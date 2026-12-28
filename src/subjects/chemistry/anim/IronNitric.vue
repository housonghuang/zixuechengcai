<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const playing = ref(false)
const done = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const TOTAL_MS = 4200
const bubbles = [
  [160, 230, 4, 0],
  [190, 240, 3, 250],
  [220, 232, 4, 500],
  [420, 228, 4, 150],
  [450, 240, 3, 400],
  [480, 230, 4, 650]
]

let raf = 0
let last = 0
let elapsed = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  elapsed += scalePlaybackDelta(dt, playbackSpeed.value)
  if (elapsed >= TOTAL_MS) {
    playing.value = false
    done.value = true
    stopRaf()
    return
  }
  raf = requestAnimationFrame(tick)
}

function play() {
  if (playing.value) return
  stopRaf()
  done.value = false
  elapsed = 0
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function reset() {
  stopRaf()
  playing.value = false
  done.value = false
  elapsed = 0
}

onBeforeUnmount(reset)

const fillDuration = computed(() => `${1.4 / playbackSpeed.value}s`)
const bubbleDuration = computed(() => `${1.4 / playbackSpeed.value}s`)
const ironTransition = computed(() => `${0.6 / playbackSpeed.value}s`)

function bubbleDelay(ms: number) {
  return `${ms / 1000 / playbackSpeed.value}s`
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">铁与稀硝酸：看“量”定产物</span>
      <span class="sub">Fe + HNO₃(稀)</span>
    </div>

    <svg viewBox="0 0 640 340" :class="{ playing, done }" role="img" aria-label="铁与稀硝酸的量">
      <!-- 左：硝酸过量 -->
      <path d="M110 80 L110 250 Q110 274 134 274 L246 274 Q270 274 270 250 L270 80" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
      <rect
        class="liquid left"
        x="118"
        y="160"
        width="144"
        height="106"
        rx="4"
        fill="#dbeafe"
        :style="{ transitionDuration: fillDuration }"
      />
      <g class="bubbles">
        <circle
          v-for="b in bubbles.slice(0, 3)"
          :key="b[0]"
          class="bub"
          :cx="b[0]"
          :cy="b[1]"
          :r="b[2]"
          fill="#e2e8f0"
          :style="{ animationDelay: bubbleDelay(b[3]), animationDuration: bubbleDuration }"
        />
      </g>
      <text x="190" y="300" text-anchor="middle" font-size="12.5" fill="#cbd5e1">硝酸过量</text>
      <text x="190" y="318" text-anchor="middle" font-size="11.5" fill="#fbbf24">Fe³⁺（黄色）</text>

      <!-- 右：铁过量 -->
      <path d="M370 80 L370 250 Q370 274 394 274 L506 274 Q530 274 530 250 L530 80" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
      <rect
        class="liquid right"
        x="378"
        y="160"
        width="144"
        height="106"
        rx="4"
        fill="#dbeafe"
        :style="{ transitionDuration: fillDuration }"
      />
      <g class="bubbles">
        <circle
          v-for="b in bubbles.slice(3)"
          :key="b[0]"
          class="bub"
          :cx="b[0]"
          :cy="b[1]"
          :r="b[2]"
          fill="#e2e8f0"
          :style="{ animationDelay: bubbleDelay(b[3]), animationDuration: bubbleDuration }"
        />
      </g>
      <!-- 过量铁粉 -->
      <g
        class="iron"
        fill="#94a3b8"
        stroke="#475569"
        stroke-width="1.5"
        :style="{ transitionDuration: ironTransition }"
      >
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
      <button class="btn" :disabled="playing" @click="play">▶ 演示反应</button>
      <button class="btn ghost" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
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
.playing .liquid.left,
.done .liquid.left {
  fill: #fde047;
}
.playing .liquid.right,
.done .liquid.right {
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
.playing .iron,
.done .iron {
  opacity: 1;
}
.controls {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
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
}
.btn.ghost:hover:not(:disabled) {
  background: #475569;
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
