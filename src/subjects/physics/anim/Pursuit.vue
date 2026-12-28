<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const gap0 = ref(25)
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const REAR_V0 = 20
const REAR_A = -2
const FRONT_V = 10
const T_END = 5

const sRear = computed(() => REAR_V0 * t.value + 0.5 * REAR_A * t.value * t.value)
const sFront = computed(() => FRONT_V * t.value)
const gap = computed(() => gap0.value - 10 * t.value + t.value * t.value)

const catchTime = computed(() => {
  const disc = 100 - 4 * gap0.value
  if (disc < 0) return null
  return (10 - Math.sqrt(disc)) / 2
})

const result = computed(() => {
  if (catchTime.value !== null && catchTime.value <= T_END) {
    return `经 t = ${catchTime.value.toFixed(2)} s 追上`
  }
  return `追不上，最小距离 ${Math.max(0, gap0.value - 25).toFixed(1)} m`
})

const SCALE = 5
const rearX = computed(() => 70 + sRear.value * SCALE)
const frontX = computed(() => 70 + (gap0.value + sFront.value) * SCALE)

let raf = 0
let elapsed = 0
let last = 0
const DURATION = 2600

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
  const k = Math.min(1, elapsed / DURATION)
  t.value = k * T_END
  if (k < 1) raf = requestAnimationFrame(tick)
  else {
    raf = 0
    playing.value = false
  }
}

function toggle() {
  if (playing.value) {
    stop()
    return
  }
  if (t.value >= T_END - 1e-6) {
    t.value = 0
    elapsed = 0
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function reset() {
  stop()
  elapsed = 0
  t.value = 0
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">追及问题 · 临界条件</span>
      <span class="sub">后车 v₀ = 20 m/s，a = −2 m/s²；前车 v = 10 m/s</span>
    </div>

    <svg viewBox="0 0 640 280" role="img" aria-label="追及问题">
      <line x1="40" y1="210" x2="600" y2="210" stroke="#475569" stroke-width="5" />

      <!-- 前车 -->
      <g :transform="`translate(${frontX},0)`">
        <rect x="-30" y="168" width="60" height="34" rx="6" fill="#f472b6" stroke="#f9a8d4" stroke-width="2" />
        <text x="0" y="190" text-anchor="middle" font-size="11" fill="#0b1220">前车</text>
      </g>

      <!-- 后车 -->
      <g :transform="`translate(${rearX},0)`">
        <rect x="-30" y="168" width="60" height="34" rx="6" fill="#60a5fa" stroke="#93c5fd" stroke-width="2" />
        <text x="0" y="190" text-anchor="middle" font-size="11" fill="#0b1220">后车</text>
      </g>

      <text x="320" y="240" text-anchor="middle" font-size="13" fill="#fbbf24">
        t = {{ t.toFixed(2) }} s　间距 = {{ gap.toFixed(1) }} m　{{ result }}
      </text>
      <text x="320" y="262" text-anchor="middle" font-size="11" fill="#64748b">
        速度相等时（t = 5 s）间距最小；若此时仍未追上，就永远追不上
      </text>
    </svg>

    <div class="sliders">
      <label>
        <span>初始间距 = {{ gap0 }} m</span>
        <input v-model.number="gap0" type="range" min="5" max="50" step="1" />
      </label>
    </div>

    <div class="controls">
      <button class="btn" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button class="btn ghost" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <p class="note">
      同向追及时，速度相等是距离最小的临界点。先判断临界时刻是否追上，再列位移关系。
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
