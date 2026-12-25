<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const friction = ref(true)
const pos = ref(0)
const playing = ref(false)
const stopped = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const V0 = 6
const A = -1.5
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
  stopped.value = false
  pos.value = 0
  elapsed = 0
  last = 0
  const tEnd = friction.value ? V0 / 1.5 : 3
  const duration = 2200
  const step = (now: number) => {
    if (!playing.value) return
    if (!last) last = now
    elapsed += scalePlaybackDelta(Math.min(60, now - last), playbackSpeed.value)
    last = now
    const k = Math.min(1, elapsed / duration)
    const t = k * tEnd
    const s = friction.value ? V0 * t + 0.5 * A * t * t : V0 * t
    pos.value = Math.min(300, s * 22)
    if (k < 1) raf = requestAnimationFrame(step)
    else {
      raf = 0
      playing.value = false
      stopped.value = friction.value
    }
  }
  raf = requestAnimationFrame(step)
}

function reset() {
  stop()
  stopped.value = false
  pos.value = 0
}

onBeforeUnmount(stop)

const status = computed(() => {
  if (playing.value) return friction.value ? '正在减速……' : '保持匀速运动'
  if (stopped.value) return '有摩擦：最终停下'
  return friction.value ? '点击“推一下”开始' : '无摩擦：将持续运动'
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">惯性 · 牛顿第一定律</span>
      <span class="sub">不受力时，物体保持原来的运动状态</span>
    </div>

    <svg viewBox="0 0 640 260" role="img" aria-label="惯性演示">
      <line x1="60" y1="200" x2="580" y2="200" stroke="#475569" stroke-width="5" />
      <text x="60" y="222" font-size="11" fill="#64748b">
        {{ friction ? '粗糙表面（有摩擦）' : '光滑表面（无摩擦）' }}
      </text>

      <g :transform="`translate(${pos},0)`">
        <rect x="100" y="160" width="70" height="40" rx="8" fill="#60a5fa" stroke="#93c5fd" stroke-width="2" />
        <text x="135" y="185" text-anchor="middle" font-size="12" fill="#0b1220">物块</text>
      </g>

      <text x="320" y="246" text-anchor="middle" font-size="13" fill="#fbbf24">
        {{ status }}
      </text>
    </svg>

    <div class="modes">
      <button :class="{ on: friction }" @click="friction = true; reset()">有摩擦</button>
      <button :class="{ on: !friction }" @click="friction = false; reset()">无摩擦</button>
    </div>

    <div class="controls">
      <button class="btn" :disabled="playing" @click="play">▶ 推一下</button>
      <button class="btn ghost" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <p class="note">
      力不是维持运动的原因，而是改变运动状态的原因。无摩擦时物块保持匀速直线运动，体现惯性。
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
.modes {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.modes button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12.5px;
  cursor: pointer;
}
.modes button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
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
