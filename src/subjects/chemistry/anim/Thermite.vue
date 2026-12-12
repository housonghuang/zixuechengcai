<script setup lang="ts">
import { ref } from 'vue'

const playing = ref(false)

function play() {
  playing.value = false
  window.setTimeout(() => (playing.value = true), 30)
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">铝热反应</span>
      <span class="sub">2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃</span>
    </div>

    <svg viewBox="0 0 640 340" :class="{ playing }" role="img" aria-label="铝热反应">
      <!-- 坩埚 -->
      <path d="M230 90 L250 240 Q252 258 270 258 L370 258 Q388 258 390 240 L410 90 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="4" />
      <path d="M242 120 L256 232 Q258 246 272 246 L368 246 Q382 246 384 232 L398 120 Z" fill="#78350f" opacity="0.6" />
      <!-- 镁条 -->
      <line x1="320" y1="40" x2="320" y2="120" stroke="#e2e8f0" stroke-width="4" />
      <circle cx="320" cy="40" r="5" fill="#fbbf24" />

      <!-- 强光 -->
      <circle class="flash" cx="320" cy="150" r="90" fill="#fde68a" opacity="0" />

      <!-- 火花 -->
      <g class="sparks" stroke="#fbbf24" stroke-width="2" stroke-linecap="round">
        <line x1="320" y1="140" x2="250" y2="70" />
        <line x1="320" y1="140" x2="390" y2="66" />
        <line x1="320" y1="140" x2="220" y2="140" />
        <line x1="320" y1="140" x2="420" y2="140" />
        <line x1="320" y1="140" x2="260" y2="200" />
        <line x1="320" y1="140" x2="380" y2="200" />
      </g>

      <!-- 铁水 -->
      <path class="iron" d="M300 250 L340 250 L332 320 Q320 332 308 320 Z" fill="#f97316" opacity="0" />

      <!-- 烟 -->
      <g class="smoke" fill="#94a3b8">
        <circle cx="280" cy="40" r="10" opacity="0.25" />
        <circle cx="350" cy="30" r="12" opacity="0.2" />
        <circle cx="310" cy="16" r="8" opacity="0.2" />
      </g>

      <text x="320" y="320" text-anchor="middle" font-size="12.5" fill="#fbbf24" class="cap">
        {{ playing ? '剧烈反应，放出大量热，生成铁水' : '点击播放，观察铝热反应' }}
      </text>
    </svg>

    <div class="controls">
      <button class="btn" @click="play">▶ 点燃镁条（引燃）</button>
    </div>

    <p class="note">
      铝热反应通常用<b>镁条引燃</b>；反应放出大量热，可用于焊接钢轨、冶炼难熔金属。实验需在沙中进行。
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
.sparks line {
  opacity: 0;
  transform-origin: 320px 140px;
}
.playing .sparks line {
  animation: spark 1.2s ease-out infinite;
}
.playing .sparks line:nth-child(2) {
  animation-delay: 0.1s;
}
.playing .sparks line:nth-child(3) {
  animation-delay: 0.2s;
}
.playing .sparks line:nth-child(4) {
  animation-delay: 0.3s;
}
.playing .sparks line:nth-child(5) {
  animation-delay: 0.4s;
}
.playing .sparks line:nth-child(6) {
  animation-delay: 0.5s;
}
@keyframes spark {
  0% {
    opacity: 1;
    transform: scale(0.2);
  }
  100% {
    opacity: 0;
    transform: scale(1.6);
  }
}
.flash {
  transition: opacity 0.4s;
}
.playing .flash {
  animation: flash 1.6s ease-out infinite;
}
@keyframes flash {
  0%,
  100% {
    opacity: 0;
  }
  20% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.15;
  }
}
.iron {
  transition: opacity 0.6s;
}
.playing .iron {
  opacity: 1;
  animation: pour 1.6s ease-in-out infinite;
}
@keyframes pour {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.9;
  }
  50% {
    transform: translateY(6px);
    opacity: 1;
  }
}
.playing .smoke circle {
  animation: rise 2.4s ease-out infinite;
}
@keyframes rise {
  0% {
    transform: translateY(0);
    opacity: 0.3;
  }
  100% {
    transform: translateY(-40px);
    opacity: 0;
  }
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
  background: #f97316;
  color: #1f2937;
  transition: 0.2s;
}
.btn:hover {
  background: #ea580c;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
