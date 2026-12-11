<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

const playing = ref(false)
const stage = ref(-1)
let timers: number[] = []

const stages = ['① 浮在水面', '② 熔成小球', '③ 四处游动', '④ 发出嘶响', '⑤ 溶液变红']

function play() {
  if (playing.value) return
  playing.value = true
  stage.value = 0
  timers = [
    window.setTimeout(() => (stage.value = 1), 650),
    window.setTimeout(() => (stage.value = 2), 1300),
    window.setTimeout(() => (stage.value = 3), 1950),
    window.setTimeout(() => (stage.value = 4), 2600),
    window.setTimeout(() => (playing.value = false), 3400)
  ]
}

function reset() {
  timers.forEach((t) => clearTimeout(t))
  timers = []
  playing.value = false
  stage.value = -1
}

onUnmounted(reset)

const waterColor = computed(() => (stage.value >= 4 ? '#f9a8d4' : '#bfdbfe'))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">钠与水反应</span>
      <span class="sub">2Na + 2H₂O = 2NaOH + H₂↑</span>
    </div>

    <svg viewBox="0 0 640 330" :class="{ playing }" role="img" aria-label="钠与水反应">
      <path
        d="M220 60 L220 250 Q220 274 244 274 L396 274 Q420 274 420 250 L420 60"
        fill="none"
        stroke="#94a3b8"
        stroke-width="4"
        stroke-linecap="round"
      />
      <rect x="230" y="140" width="180" height="124" rx="4" :fill="waterColor" style="transition: fill 1.4s" />
      <line x1="230" y1="140" x2="410" y2="140" stroke="#e2e8f0" stroke-width="2" opacity="0.7" />

      <text x="320" y="108" text-anchor="middle" font-size="12" fill="#94a3b8">
        水中滴有酚酞
      </text>

      <!-- 钠 -->
      <circle class="na" cx="320" cy="132" r="12" fill="#cbd5e1" stroke="#64748b" stroke-width="2" />

      <!-- 气泡 -->
      <g v-if="playing">
        <circle class="bubble" cx="285" cy="235" r="4" fill="#e2e8f0" style="animation-delay: 0s" />
        <circle class="bubble" cx="305" cy="245" r="3" fill="#e2e8f0" style="animation-delay: 0.2s" />
        <circle class="bubble" cx="330" cy="238" r="5" fill="#e2e8f0" style="animation-delay: 0.4s" />
        <circle class="bubble" cx="355" cy="248" r="3" fill="#e2e8f0" style="animation-delay: 0.15s" />
        <circle class="bubble" cx="375" cy="232" r="4" fill="#e2e8f0" style="animation-delay: 0.55s" />
      </g>

      <text x="320" y="304" text-anchor="middle" font-size="14" font-weight="700" fill="#fbbf24">
        {{ stage >= 0 ? stages[stage] : '点击“播放”观察现象' }}
      </text>
    </svg>

    <div class="controls">
      <button class="btn" :disabled="playing" @click="play">▶ 播放</button>
      <button class="btn ghost" @click="reset">重置</button>
    </div>
    <p class="note">现象记忆：<b>浮、熔、游、响、红</b>。钠密度比水小、熔点低、反应放热、生成 NaOH 使酚酞变红。</p>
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
.na {
  transform-box: fill-box;
  transform-origin: center;
}
svg.playing .na {
  animation: swim 3.2s ease-in-out forwards;
}
@keyframes swim {
  0% {
    transform: translate(0, 0) scale(1);
  }
  20% {
    transform: translate(20px, -3px) scale(0.85);
  }
  40% {
    transform: translate(-24px, 1px) scale(0.65);
  }
  60% {
    transform: translate(32px, -2px) scale(0.5);
  }
  80% {
    transform: translate(-12px, 0) scale(0.3);
  }
  100% {
    transform: translate(10px, 0) scale(0);
    opacity: 0;
  }
}
.bubble {
  opacity: 0;
}
svg.playing .bubble {
  animation: rise 1.3s ease-in infinite;
}
@keyframes rise {
  0% {
    transform: translateY(0);
    opacity: 0.8;
  }
  100% {
    transform: translateY(-70px);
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
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
