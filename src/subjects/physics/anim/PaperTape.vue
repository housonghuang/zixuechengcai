<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const a = ref(1.2)
const T = 0.1
const visible = ref(7)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const dots = computed(() =>
  Array.from({ length: 7 }, (_, i) => ({
    i,
    t: i * T,
    x: 0.5 * a.value * (i * T) * (i * T)
  }))
)

const maxX = computed(() => dots.value[6].x)
const scale = computed(() => 520 / Math.max(maxX.value, 0.01))
const px = (x: number) => 60 + x * scale.value

const v3 = computed(() => (dots.value[4].x - dots.value[2].x) / (2 * T))
const accel = computed(
  () => (dots.value[4].x - 2 * dots.value[3].x + dots.value[2].x) / (T * T)
)

let raf = 0
let elapsed = 0
let last = 0
const STEP_MS = 180

function stop() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  elapsed += scalePlaybackDelta(Math.min(60, now - last), playbackSpeed.value)
  last = now
  visible.value = Math.min(7, Math.floor(elapsed / STEP_MS) + 1)
  if (visible.value >= 7) {
    stop()
  } else {
    raf = requestAnimationFrame(tick)
  }
}

function play() {
  stop()
  visible.value = 1
  elapsed = 0
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function showAll() {
  stop()
  visible.value = 7
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">打点计时器 · 纸带分析</span>
      <span class="sub">T = 0.1 s，相邻计数点间位移差为定值</span>
    </div>

    <svg viewBox="0 0 640 280" role="img" aria-label="纸带分析">
      <rect x="40" y="150" width="560" height="52" rx="6" fill="#0b1220" stroke="#475569" stroke-width="2" />
      <g v-for="d in dots" :key="d.i">
        <circle
          v-if="d.i < visible"
          :cx="px(d.x)"
          cy="176"
          r="5"
          fill="#fbbf24"
          stroke="#f59e0b"
          stroke-width="1.5"
        />
        <text
          v-if="d.i < visible"
          :x="px(d.x)"
          y="196"
          text-anchor="middle"
          font-size="10"
          fill="#94a3b8"
        >
          {{ d.i }}
        </text>
      </g>

      <line x1="60" y1="130" x2="580" y2="130" stroke="#334155" stroke-width="1" stroke-dasharray="4 4" />
      <text x="60" y="122" font-size="11" fill="#64748b">计数点间距逐渐增大 → 加速运动</text>

      <text x="320" y="246" text-anchor="middle" font-size="13" fill="#fbbf24">
        v₃ = (x₄ − x₂) / 2T = {{ v3.toFixed(2) }} m/s　　a = Δx / T² = {{ accel.toFixed(2) }} m/s²
      </text>
    </svg>

    <div class="sliders">
      <label>
        <span>加速度 a = {{ a.toFixed(1) }} m/s²</span>
        <input v-model.number="a" type="range" min="0.4" max="2" step="0.1" />
      </label>
    </div>

    <div class="controls">
      <button class="btn" :disabled="playing" @click="play">{{ playing ? '⏸ 打点中' : '▶ 打点' }}</button>
      <button class="btn ghost" @click="showAll">显示全部</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <p class="note">
      匀变速直线运动中，相邻相等时间内的位移差 Δx = aT²；某点瞬时速度等于相邻两点间的平均速度。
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
.controls {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.btn {
  border: 0;
  border-radius: 9px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  background: #3b82f6;
  color: #fff;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.5;
  cursor: default;
}
.btn.ghost {
  background: #334155;
  color: #cbd5e1;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
