<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const v0 = ref(5)
const a = ref(2)
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const T_MAX = 5
const V_MIN = -10
const V_MAX = 30

const px = (time: number) => 54 + (time / T_MAX) * 520
const py = (v: number) => 272 - ((v - V_MIN) / (V_MAX - V_MIN)) * 232

const curve = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 100; i++) {
    const time = (i / 100) * T_MAX
    const v = v0.value + a.value * time
    pts.push(`${i === 0 ? 'M' : 'L'} ${px(time).toFixed(1)} ${py(v).toFixed(1)}`)
  }
  return pts.join(' ')
})

const area = computed(() => {
  return `M ${px(0)} ${py(0)} L ${px(0)} ${py(v0.value)} ${curve.value.replace(/^M/, 'L')} L ${px(T_MAX)} ${py(0)} Z`
})

const currentV = computed(() => v0.value + a.value * t.value)
const currentX = computed(() => v0.value * t.value + 0.5 * a.value * t.value * t.value)

const pointX = computed(() => px(t.value))
const pointY = computed(() => py(currentV.value))

let raf = 0
let elapsed = 0
let last = 0
const DURATION = 2400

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
  t.value = k * T_MAX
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
  if (t.value >= T_MAX - 1e-6) {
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

watch([v0, a], () => {
  if (playing.value) reset()
})

onBeforeUnmount(stop)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">匀变速直线运动 · v-t 图像</span>
      <span class="sub">v = v₀ + at，面积表示位移</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="速度时间图像">
      <!-- 坐标轴 -->
      <line x1="54" :y1="py(0)" x2="590" :y2="py(0)" stroke="#475569" stroke-width="1.5" />
      <line :x1="px(0)" y1="30" :x2="px(0)" y2="282" stroke="#475569" stroke-width="1.5" />
      <text x="596" :y="py(0) + 4" font-size="11" fill="#94a3b8">t/s</text>
      <text :x="px(0) - 8" y="28" font-size="11" fill="#94a3b8" text-anchor="end">v/(m·s⁻¹)</text>

      <text :x="px(0)" :y="py(0) + 16" font-size="10" fill="#64748b" text-anchor="middle">0</text>
      <text :x="px(2.5)" :y="py(0) + 16" font-size="10" fill="#64748b" text-anchor="middle">2.5</text>
      <text :x="px(5)" :y="py(0) + 16" font-size="10" fill="#64748b" text-anchor="middle">5</text>

      <!-- 面积 -->
      <path :d="area" fill="#3b82f6" opacity="0.16" />
      <!-- 图线 -->
      <path :d="curve" fill="none" stroke="#60a5fa" stroke-width="3" />
      <!-- 当前点 -->
      <circle :cx="pointX" :cy="pointY" r="6" fill="#fbbf24" stroke="#f59e0b" stroke-width="2" />
      <line :x1="pointX" :y1="pointY" :x2="pointX" :y2="py(0)" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3 4" />

      <text x="320" y="304" text-anchor="middle" font-size="12" fill="#fbbf24">
        t = {{ t.toFixed(2) }} s，v = {{ currentV.toFixed(1) }} m/s，x = {{ currentX.toFixed(1) }} m
      </text>
    </svg>

    <div class="sliders">
      <label>
        <span>v₀ = {{ v0.toFixed(1) }} m/s</span>
        <input v-model.number="v0" type="range" min="-5" max="20" step="0.5" />
      </label>
      <label>
        <span>a = {{ a.toFixed(1) }} m/s²</span>
        <input v-model.number="a" type="range" min="-5" max="5" step="0.5" />
      </label>
    </div>

    <div class="controls">
      <button class="btn" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button class="btn ghost" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <p class="note">
      斜率表示加速度；图线与时间轴围成的面积表示位移。a 与 v₀ 同号时加速，异号时先减速。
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
  grid-template-columns: 130px 1fr;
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
