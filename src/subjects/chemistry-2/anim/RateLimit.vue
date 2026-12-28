<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const tabs = [
  { key: 'conc', label: '浓度' },
  { key: 'temp', label: '温度' },
  { key: 'cat', label: '催化剂' }
]
const activeTab = ref('conc')
const conc = ref(2)
const temp = ref(25)
const catalyst = ref(false)
const playing = ref(false)
const progress = ref(0)
const { speed } = usePlaybackSpeed()
const DURATION = 4
let raf = 0
let last = 0

const factor = computed(() => {
  if (activeTab.value === 'conc') return Math.max(0.3, conc.value / 1)
  if (activeTab.value === 'temp') return Math.max(0.4, Math.min(4, Math.pow(2, (temp.value - 25) / 20)))
  return catalyst.value ? 3 : 1
})
const particleCount = computed(() => Math.max(3, Math.min(16, Math.round(3 + factor.value * 2))))
const readout = computed(() => {
  if (activeTab.value === 'conc') return 'c(反应物) = ' + conc.value.toFixed(1) + ' mol/L，相对速率约 ' + factor.value.toFixed(1) + '×'
  if (activeTab.value === 'temp') return '温度 = ' + temp.value + ' ℃，相对速率约 ' + factor.value.toFixed(1) + '×'
  return catalyst.value ? '加入催化剂，相对速率约 3×，平衡不移动' : '未加催化剂，相对速率 1×'
})
const formula = computed(() => {
  if (activeTab.value === 'conc') return '增大反应物浓度 → 单位体积内活化分子数增多 → 有效碰撞增多 → 速率加快'
  if (activeTab.value === 'temp') return '升高温度 → 活化分子百分数增大 → 有效碰撞增多 → 速率加快'
  return '催化剂 → 降低反应活化能 → 活化分子百分数增大 → 速率加快（平衡不移动）'
})

const dots = computed(() =>
  Array.from({ length: particleCount.value }, (_, i) => {
    const base = (i * 97) % 100
    const x = 70 + ((base / 100 + progress.value * (0.6 + factor.value * 0.22)) % 1) * 300
    const y = 84 + (i % 4) * 26 + Math.sin((progress.value * 8 + i) * 1.7) * 6
    return { x, y, r: 4 + (i % 3) }
  })
)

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
  progress.value += (scalePlaybackDelta(dt, speed.value) * factor.value) / DURATION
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
function setTab(key: string) {
  activeTab.value = key
}
watch([conc, temp, catalyst], () => {
  reset()
})
onBeforeUnmount(stop)
</script>

<template>
  <div class="player lesson-coach lab2 rate-lab">
    <div class="head">
      <span class="title">化学反应速率 · 影响因素模拟</span>
      <span class="sub">拖动滑块改变条件，点击演示观察粒子与有效碰撞变化</span>
    </div>
    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" type="button" :class="{ on: t.key === activeTab }" @click="setTab(t.key)">
        {{ t.label }}
      </button>
    </div>

    <div class="slider-row">
      <template v-if="activeTab === 'conc'">
        <label>反应物浓度：{{ conc.toFixed(1) }} mol/L</label>
        <input v-model.number="conc" type="range" min="0.5" max="4" step="0.5" aria-label="反应物浓度" />
      </template>
      <template v-else-if="activeTab === 'temp'">
        <label>温度：{{ temp }} ℃</label>
        <input v-model.number="temp" type="range" min="10" max="80" step="5" aria-label="温度" />
      </template>
      <template v-else>
        <label>催化剂</label>
        <div class="picks">
          <button type="button" :class="{ on: !catalyst }" @click="catalyst = false">不加催化剂</button>
          <button type="button" :class="{ on: catalyst }" @click="catalyst = true">加入催化剂</button>
        </div>
      </template>
    </div>

    <div class="stage">
      <svg viewBox="0 0 500 220" role="img" aria-label="化学反应速率影响因素模拟">
        <rect x="0" y="0" width="500" height="220" rx="14" class="lab-bg" />
        <rect x="54" y="34" width="392" height="152" rx="14" class="lab-vessel" stroke-width="2" />
        <g v-for="(d, i) in dots" :key="i">
          <circle :cx="d.x" :cy="d.y" :r="d.r" :fill="activeTab === 'temp' ? '#f97316' : activeTab === 'cat' ? '#34d399' : '#60a5fa'" opacity="0.86" />
        </g>
        <text x="62" y="190" class="lab-text" font-size="12">{{ readout }}</text>
        <text x="438" y="190" text-anchor="end" class="lab-muted" font-size="11">反应进程 {{ Math.round(progress * 100) }}%</text>
      </svg>
    </div>
    <div class="formula">{{ formula }}</div>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 演示' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
      <span class="readout">速率约为原来的 {{ factor.toFixed(1) }} 倍</span>
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>

    <div class="row">
      <b>微观解释</b>
      <span>增大浓度或升高温度都能增加单位时间内有效碰撞的次数；催化剂通过降低活化能使更多普通分子成为活化分子。注意：催化剂只改变速率，不影响平衡转化率。</span>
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
.slider-row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.slider-row label { font-size: 12.5px; color: #cbd5e1; }
.slider-row input[type='range'] { flex: 1; min-width: 180px; accent-color: #3b82f6; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 8px; }
.stage svg { display: block; width: 100%; height: auto; }
.lab-bg { fill: #0b1220; }
.lab-vessel { fill: rgba(15, 23, 42, 0.6); stroke: #475569; }
.lab-text { fill: #e2e8f0; }
.lab-muted { fill: #94a3b8; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 13.5px; color: #fbbf24; line-height: 1.65; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.readout { font-size: 12px; color: #94a3b8; padding: 4px 10px; border: 1px solid #334155; border-radius: 999px; background: #0f172a; }
.progress { height: 6px; border-radius: 999px; background: #0f172a; border: 1px solid #334155; margin-top: 6px; overflow: hidden; }
.progress i { display: block; height: 100%; background: #3b82f6; transition: width 0.08s linear; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.row b { color: #93c5fd; flex-shrink: 0; }
</style>
