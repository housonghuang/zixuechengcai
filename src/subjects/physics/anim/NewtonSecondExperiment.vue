<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const F = ref(2)
const m = ref(1)
const a = computed(() => F.value / m.value)
const pos = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
let raf = 0
let elapsed = 0
let last = 0

function stop() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

function play() {
  if (playing.value) return
  playing.value = true
  pos.value = 0
  elapsed = 0
  last = 0
  const duration = 1400
  const step = (now: number) => {
    if (!playing.value) return
    if (!last) last = now
    elapsed += scalePlaybackDelta(Math.min(60, now - last), playbackSpeed.value)
    last = now
    const k = Math.min(1, elapsed / duration)
    const t = k * 1.2
    pos.value = Math.min(250, 0.5 * a.value * t * t * 40)
    if (k < 1) raf = requestAnimationFrame(step)
    else {
      raf = 0
      playing.value = false
    }
  }
  raf = requestAnimationFrame(step)
}

function reset() {
  stop()
  pos.value = 0
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">实验：加速度与力、质量的关系</span>
      <span class="sub">控制变量法，F合 = ma</span>
    </div>

    <svg viewBox="0 0 640 300" role="img" aria-label="牛顿第二定律实验">
      <line x1="60" y1="238" x2="580" y2="238" stroke="#475569" stroke-width="4" />
      <text x="60" y="258" font-size="10" fill="#64748b">轨道</text>

      <!-- 小车 -->
      <g :transform="`translate(${pos},0)`">
        <rect x="120" y="188" width="96" height="44" rx="8" fill="#334155" stroke="#93c5fd" stroke-width="2" />
        <circle cx="142" cy="236" r="9" fill="#0b1220" stroke="#94a3b8" stroke-width="2" />
        <circle cx="194" cy="236" r="9" fill="#0b1220" stroke="#94a3b8" stroke-width="2" />
        <text x="168" y="214" text-anchor="middle" font-size="12" fill="#e2e8f0">小车</text>
      </g>

      <!-- 拉力箭头 -->
      <line
        x1="220"
        y1="210"
        :x2="220 + F * 30"
        y2="210"
        stroke="#fbbf24"
        stroke-width="4"
        marker-end="url(#arw)"
      />
      <defs>
        <marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
        </marker>
      </defs>
      <text :x="220 + F * 15" y="200" text-anchor="middle" font-size="11" fill="#fbbf24">F = {{ F.toFixed(1) }} N</text>

      <text x="320" y="286" text-anchor="middle" font-size="14" font-weight="700" fill="#86efac">
        a = F / m = {{ a.toFixed(2) }} m/s²
      </text>
    </svg>

    <div class="sliders">
      <label>
        <span>拉力 F = {{ F.toFixed(1) }} N</span>
        <input v-model.number="F" type="range" min="0.5" max="5" step="0.5" />
      </label>
      <label>
        <span>质量 m = {{ m.toFixed(1) }} kg</span>
        <input v-model.number="m" type="range" min="0.5" max="5" step="0.5" />
      </label>
    </div>

    <div class="controls">
      <button class="btn" :disabled="playing" @click="play">▶ 启动</button>
      <button class="btn ghost" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <p class="note">
      保持 m 不变，a 与 F 成正比；保持 F 不变，a 与 m 成反比。实验中需平衡摩擦力，并让砂桶质量远小于小车质量。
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
