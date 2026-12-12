<script setup lang="ts">
import { computed, ref } from 'vue'

const vacuum = ref(true)
const t = ref(0)
const playing = ref(false)

const H = 20
const G = 9.8
const heavyFactor = computed(() => 1)
const lightFactor = computed(() => (vacuum.value ? 1 : 0.55))

const endTime = computed(() => Math.sqrt((2 * H) / (G * Math.min(heavyFactor.value, lightFactor.value))))

const heavyY = computed(() => Math.max(0, H - 0.5 * G * heavyFactor.value * t.value * t.value))
const lightY = computed(() => Math.max(0, H - 0.5 * G * lightFactor.value * t.value * t.value))

const mapY = (h: number) => 250 - (h / H) * 200

function play() {
  if (playing.value) return
  playing.value = true
  t.value = 0
  const start = performance.now()
  const duration = 2800
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / duration)
    t.value = k * endTime.value
    if (k < 1) requestAnimationFrame(step)
    else playing.value = false
  }
  requestAnimationFrame(step)
}

function reset() {
  playing.value = false
  t.value = 0
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">自由落体运动</span>
      <span class="sub">v₀ = 0，a = g，与质量无关</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="自由落体">
      <line x1="80" y1="262" x2="560" y2="262" stroke="#475569" stroke-width="3" />
      <text x="320" y="286" text-anchor="middle" font-size="11" fill="#64748b">地面</text>

      <!-- 重球 -->
      <circle cx="220" :cy="mapY(heavyY)" r="14" fill="#60a5fa" stroke="#93c5fd" stroke-width="2" />
      <text x="220" y="42" text-anchor="middle" font-size="12" fill="#93c5fd">重球</text>

      <!-- 轻球 -->
      <circle cx="420" :cy="mapY(lightY)" r="14" fill="#f472b6" stroke="#f9a8d4" stroke-width="2" />
      <text x="420" y="42" text-anchor="middle" font-size="12" fill="#f9a8d4">轻球</text>

      <text x="320" y="312" text-anchor="middle" font-size="12" fill="#fbbf24">
        t = {{ t.toFixed(2) }} s　|　重球 v = {{ (G * heavyFactor * t).toFixed(1) }} m/s　轻球 v = {{ (G * lightFactor * t).toFixed(1) }} m/s
      </text>
    </svg>

    <div class="controls">
      <button class="chip" :class="{ on: vacuum }" @click="vacuum = true">真空中</button>
      <button class="chip" :class="{ on: !vacuum }" @click="vacuum = false">有空气阻力（示意）</button>
      <button class="btn" :disabled="playing" @click="play">▶ 释放</button>
      <button class="btn ghost" @click="reset">重置</button>
    </div>

    <p class="note">
      真空中所有物体下落加速度相同，与质量无关；有空气阻力时，轻的物体下落更慢（示意图，非精确计算）。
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
.controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
}
.chip {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}
.chip.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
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
