<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const playing = ref(false)
const finished = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const TOTAL_MS = 4200
const sparks = [
  [320, 140, 250, 70],
  [320, 140, 390, 66],
  [320, 140, 220, 140],
  [320, 140, 420, 140],
  [320, 140, 260, 200],
  [320, 140, 380, 200]
]
const smoke = [
  { cx: 280, cy: 40, r: 10 },
  { cx: 350, cy: 30, r: 12 },
  { cx: 310, cy: 16, r: 8 }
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
    finished.value = true
    stopRaf()
    return
  }
  raf = requestAnimationFrame(tick)
}

function play() {
  if (playing.value) return
  stopRaf()
  finished.value = false
  elapsed = 0
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function reset() {
  stopRaf()
  playing.value = false
  finished.value = false
  elapsed = 0
}

onBeforeUnmount(reset)

const sparkDuration = computed(() => `${1.2 / playbackSpeed.value}s`)
const flashDuration = computed(() => `${1.6 / playbackSpeed.value}s`)
const ironDuration = computed(() => `${1.6 / playbackSpeed.value}s`)
const smokeDuration = computed(() => `${2.4 / playbackSpeed.value}s`)
const flashTransition = computed(() => `${0.4 / playbackSpeed.value}s`)
const ironTransition = computed(() => `${0.6 / playbackSpeed.value}s`)

function sparkDelay(i: number) {
  return `${(0.1 * i) / playbackSpeed.value}s`
}

const caption = computed(() =>
  playing.value
    ? '剧烈反应，放出大量热，生成铁水'
    : finished.value
      ? '反应完成：生成铁水和 Al₂O₃'
      : '点击播放，观察铝热反应'
)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">铝热反应</span>
      <span class="sub">2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃</span>
    </div>

    <svg viewBox="0 0 640 340" :class="{ playing, finished }" role="img" aria-label="铝热反应">
      <!-- 坩埚 -->
      <path d="M230 90 L250 240 Q252 258 270 258 L370 258 Q388 258 390 240 L410 90 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="4" />
      <path d="M242 120 L256 232 Q258 246 272 246 L368 246 Q382 246 384 232 L398 120 Z" fill="#78350f" opacity="0.6" />
      <!-- 镁条 -->
      <line x1="320" y1="40" x2="320" y2="120" stroke="#e2e8f0" stroke-width="4" />
      <circle cx="320" cy="40" r="5" fill="#fbbf24" />

      <!-- 强光 -->
      <circle
        class="flash"
        cx="320"
        cy="150"
        r="90"
        fill="#fde68a"
        opacity="0"
        :style="{ animationDuration: flashDuration, transitionDuration: flashTransition }"
      />

      <!-- 火花 -->
      <g class="sparks" stroke="#fbbf24" stroke-width="2" stroke-linecap="round">
        <line
          v-for="(s, i) in sparks"
          :key="i"
          :x1="s[0]"
          :y1="s[1]"
          :x2="s[2]"
          :y2="s[3]"
          :style="{ animationDuration: sparkDuration, animationDelay: sparkDelay(i) }"
        />
      </g>

      <!-- 铁水 -->
      <path
        class="iron"
        d="M300 250 L340 250 L332 320 Q320 332 308 320 Z"
        fill="#f97316"
        opacity="0"
        :style="{ animationDuration: ironDuration, transitionDuration: ironTransition }"
      />

      <!-- 烟 -->
      <g class="smoke" fill="#94a3b8">
        <circle
          v-for="s in smoke"
          :key="s.cx"
          :cx="s.cx"
          :cy="s.cy"
          :r="s.r"
          opacity="0.2"
          :style="{ animationDuration: smokeDuration }"
        />
      </g>

      <text x="320" y="320" text-anchor="middle" font-size="12.5" fill="#fbbf24" class="cap">
        {{ caption }}
      </text>
    </svg>

    <div class="controls">
      <button class="btn" :disabled="playing" @click="play">▶ 点燃镁条（引燃）</button>
      <button class="btn ghost" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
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
.playing .iron,
.finished .iron {
  opacity: 1;
}
.playing .iron {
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
  background: #f97316;
  color: #1f2937;
  transition: 0.2s;
}
.btn:hover:not(:disabled) {
  background: #ea580c;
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
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
