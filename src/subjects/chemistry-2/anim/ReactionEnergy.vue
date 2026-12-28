<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const tabs = [
  { key: 'exo', label: '放热反应' },
  { key: 'endo', label: '吸热反应' }
]
const activeTab = ref('exo')
const { speed } = usePlaybackSpeed()
const playing = ref(false)
const progress = ref(0)
const DURATION = 4
let raf = 0
let last = 0

function stop() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  progress.value += scalePlaybackDelta(dt, speed.value) / DURATION
  if (progress.value >= 1) {
    progress.value = 1
    stop()
    return
  }
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    stop()
    return
  }
  if (progress.value >= 1) progress.value = 0
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function reset() {
  stop()
  progress.value = 0
}

watch(activeTab, reset)
onBeforeUnmount(stop)

const isExo = computed(() => activeTab.value === 'exo')
const yStart = computed(() => (isExo.value ? 64 : 148))
const yEnd = computed(() => (isExo.value ? 148 : 64))
const curvePath = computed(() => {
  const y1 = yStart.value
  const y2 = yEnd.value
  return 'M90 ' + y1 + ' C160 ' + y1 + ' 180 42 250 42 C320 42 340 ' + y2 + ' 420 ' + y2
})
function cubic(p0: number, p1: number, p2: number, p3: number, t: number) {
  const u = 1 - t
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
}
const markerX = computed(() => {
  const p = progress.value
  if (p <= 0.5) return cubic(90, 160, 180, 250, p / 0.5)
  return cubic(250, 320, 340, 420, (p - 0.5) / 0.5)
})
const markerY = computed(() => {
  const p = progress.value
  const y1 = yStart.value
  const y2 = yEnd.value
  const seg = p <= 0.5 ? p / 0.5 : (p - 0.5) / 0.5
  return cubic(y1, y1, 42, 42, seg) * (p <= 0.5 ? 1 : 0) + (p <= 0.5 ? 0 : cubic(42, 42, y2, y2, seg))
})
const phase = computed(() => {
  if (progress.value < 0.3) return '旧化学键断裂：吸收能量'
  if (progress.value < 0.72) return '形成新化学键：放出能量'
  return isExo.value ? '生成物总能量低于反应物，反应放热' : '生成物总能量高于反应物，反应吸热'
})
const equation = computed(() =>
  isExo.value ? 'H₂ + Cl₂ =点燃= 2HCl（放热反应）' : 'Ba(OH)₂·8H₂O + 2NH₄Cl = BaCl₂ + 2NH₃↑ + 10H₂O（吸热反应）'
)
</script>

<template>
  <div class="player lesson-coach lab2 energy-lab">
    <div class="head">
      <span class="title">化学反应与能量 · 能量变化示意</span>
      <span class="sub">观察反应物、生成物总能量与反应吸放热的关系</span>
    </div>
    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" type="button" :class="{ on: t.key === activeTab }" @click="activeTab = t.key">
        {{ t.label }}
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 500 220" role="img" aria-label="化学反应能量变化图">
        <rect x="0" y="0" width="500" height="220" rx="14" class="lab-bg" />
        <line x1="62" y1="180" x2="470" y2="180" class="lab-axis" stroke-width="2" />
        <line x1="62" y1="30" x2="62" y2="180" class="lab-axis" stroke-width="2" />
        <text x="470" y="200" text-anchor="end" class="lab-muted" font-size="11">反应进程</text>
        <text x="30" y="120" transform="rotate(-90 30 120)" text-anchor="middle" class="lab-muted" font-size="11">能量</text>
        <path :d="curvePath" fill="none" class="lab-curve" stroke-width="4" stroke-linecap="round" />
        <line x1="90" :y1="yStart" x2="420" :y2="yStart" class="lab-guide" stroke-dasharray="5 5" />
        <line x1="90" :y1="yEnd" x2="420" :y2="yEnd" class="lab-guide" stroke-dasharray="5 5" />
        <text x="92" :y="yStart - 10" class="lab-text" font-size="12">反应物总能量</text>
        <text x="332" :y="yEnd - 10" class="lab-text" font-size="12">生成物总能量</text>
        <line x1="452" :y1="yStart" :x2="452" :y2="yEnd" class="lab-delta" stroke-width="2" />
        <polygon :points="isExo ? '446,' + (yEnd - 8) + ' 458,' + (yEnd - 8) + ' 452,' + yEnd : '446,' + (yEnd + 8) + ' 458,' + (yEnd + 8) + ' 452,' + yEnd" class="lab-delta-head" />
        <text x="462" :y="(yStart + yEnd) / 2 + 4" class="lab-delta-text" font-size="11">{{ isExo ? '放热' : '吸热' }}</text>
        <circle :cx="markerX" :cy="markerY" r="8" class="lab-marker" />
        <circle :cx="markerX" :cy="markerY" r="3" class="lab-marker-core" />
      </svg>
    </div>

    <div class="formula">{{ equation }}</div>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 演示' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
      <span class="readout">{{ Math.round(progress * 100) }}% · {{ phase }}</span>
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>
    <div class="row">
      <b>能量关系</b>
      <span v-if="isExo">反应物总能量高于生成物总能量，多余能量以热能等形式放出；断裂旧键吸收的总能量小于形成新键放出的总能量。</span>
      <span v-else>反应物总能量低于生成物总能量，需要吸收能量；断裂旧键吸收的总能量大于形成新键放出的总能量。</span>
    </div>
    <div class="row">
      <b>易错</b>
      <span>反应吸放热与是否需要加热没有必然联系：燃烧需要点燃但属于放热反应，Ba(OH)₂·8H₂O 与 NH₄Cl 常温下即可反应但属于吸热反应。</span>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 10px; }
.stage svg { display: block; width: 100%; height: auto; }
.lab-bg { fill: #0b1220; }
.lab-axis { stroke: #475569; }
.lab-guide { stroke: #475569; }
.lab-curve { stroke: #60a5fa; }
.lab-text { fill: #e2e8f0; }
.lab-muted { fill: #94a3b8; }
.lab-delta { stroke: #f59e0b; }
.lab-delta-head { fill: #f59e0b; }
.lab-delta-text { fill: #fbbf24; font-weight: 700; }
.lab-marker { fill: #f59e0b; opacity: 0.35; }
.lab-marker-core { fill: #ffffff; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; line-height: 1.65; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.readout { font-size: 12px; color: #94a3b8; padding: 4px 10px; border: 1px solid #334155; border-radius: 999px; background: #0f172a; }
.progress { height: 6px; border-radius: 999px; background: #0f172a; border: 1px solid #334155; margin-top: 6px; overflow: hidden; }
.progress i { display: block; height: 100%; background: #3b82f6; transition: width 0.08s linear; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.row b { color: #93c5fd; flex-shrink: 0; }
</style>
