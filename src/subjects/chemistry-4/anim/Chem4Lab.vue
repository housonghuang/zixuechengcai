<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import { labSpecs, type LabTab } from './labData'

const props = defineProps<{ lessonId: string }>()
const spec = computed(() => labSpecs[props.lessonId])

const activeKey = ref('')
const activeTab = computed<LabTab | undefined>(
  () => spec.value?.tabs.find((t) => t.label === activeKey.value) ?? spec.value?.tabs[0]
)
const sliderValue = ref(0)
const { speed } = usePlaybackSpeed()
const playing = ref(false)
const progress = ref(0)
const DURATION = 3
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
  if (spec.value) sliderValue.value = spec.value.slider.init
  activeKey.value = spec.value?.tabs[0]?.label ?? ''
}
function setTab(label: string) {
  stop()
  activeKey.value = label
  progress.value = 0
}

watch(
  () => props.lessonId,
  () => {
    reset()
  },
  { immediate: true }
)
onBeforeUnmount(stop)

const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0+$/, ''))
const readout = computed(() => (activeTab.value?.readout ?? '').replace(/\{v\}/g, fmt(sliderValue.value)))
const kind = computed(() => spec.value?.kind ?? 'atom')
const factor = computed(() => activeTab.value?.factor ?? 1)
const valueLabel = computed(() => `${fmt(sliderValue.value)}${spec.value?.slider.unit ?? ''}`)

/* 原子模型：能层与电子 */
const shells = computed(() => {
  const n = Math.max(1, Math.min(4, Math.round(sliderValue.value <= 4 ? sliderValue.value : 3)))
  return Array.from({ length: n }, (_, i) => ({
    r: 26 + (i + 1) * 20,
    count: Math.min(8, 2 * (i + 1)),
    phase: i * 0.8
  }))
})
function electronPos(r: number, index: number, total: number, phase: number) {
  const a = (index / total) * Math.PI * 2 + phase + progress.value * Math.PI * 2
  return { x: 240 + Math.cos(a) * r, y: 112 + Math.sin(a) * r }
}

/* 共价键示意：两原子与电子对 */
const bondOffset = computed(() => {
  const base = 46 + Math.abs(factor.value - 1) * 20
  const spread = kind.value === 'bond' ? (sliderValue.value <= 4 ? sliderValue.value * 4 : 0) : 0
  return Math.max(22, Math.min(78, base + spread))
})
const pairX = computed(() => {
  const from = 240 - bondOffset.value + 12
  const to = 240 + bondOffset.value - 12
  return from + (to - from) * progress.value
})

/* 晶体点阵：间距受滑块影响 */
const spacing = computed(() => {
  const v = sliderValue.value
  if (v >= 100 && v <= 600) return 26 + (v - 100) / 500 * 26
  return 34
})
const lattice = computed(() => {
  const s = spacing.value
  const pts: { x: number; y: number }[] = []
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      pts.push({ x: 240 + (col - 1) * s, y: 112 + (row - 1) * s })
    }
  }
  return pts
})
const highlightIndex = computed(() => Math.min(8, Math.floor(progress.value * 9)))

/* 有机碳链示意 */
const carbonCount = computed(() => {
  if (props.lessonId === 'organic-structure' || props.lessonId === 'alkanes' || props.lessonId === 'alkenes-alkynes' || props.lessonId === 'organic-research') {
    return Math.max(1, Math.min(6, Math.round(sliderValue.value <= 6 ? sliderValue.value : 4)))
  }
  return 4
})
const chain = computed(() => {
  const n = carbonCount.value
  const step = 56
  const startX = 240 - ((n - 1) * step) / 2
  return Array.from({ length: n }, (_, i) => ({
    x: startX + i * step,
    y: 112 + (i % 2 === 0 ? -22 : 22)
  }))
})
const probeX = computed(() => {
  const n = carbonCount.value
  const step = 56
  const startX = 240 - ((n - 1) * step) / 2
  return startX + progress.value * (n - 1) * step
})
const probeY = computed(() => 112 + Math.sin(progress.value * (carbonCount.value - 1) * Math.PI) * 28)
</script>

<template>
  <div v-if="spec && activeTab" class="player chem4-lab">
    <div class="head">
      <span class="title">{{ spec.title }}</span>
      <span class="sub">{{ spec.sub }}</span>
    </div>
    <div class="tabs">
      <button
        v-for="t in spec.tabs"
        :key="t.label"
        type="button"
        :class="{ on: t.label === activeTab.label }"
        @click="setTab(t.label)"
      >
        {{ t.label }}
      </button>
    </div>

    <div class="stage">
      <svg v-if="kind === 'atom'" viewBox="0 0 480 224" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="224" rx="14" class="c4-bg" />
        <text x="24" y="28" class="c4-muted" font-size="12">{{ spec.axis?.[0] ?? '原子核' }}</text>
        <text x="456" y="28" text-anchor="end" class="c4-muted" font-size="12">{{ spec.axis?.[1] ?? '能层' }}</text>
        <circle cx="240" cy="112" r="14" class="c4-nucleus" />
        <text x="240" y="116" text-anchor="middle" class="c4-nucleus-text" font-size="10">+</text>
        <g v-for="(s, si) in shells" :key="si">
          <circle cx="240" cy="112" :r="s.r" fill="none" class="c4-orbit" stroke-width="1.5" />
          <circle
            v-for="i in s.count"
            :key="i"
            :cx="electronPos(s.r, i - 1, s.count, s.phase).x"
            :cy="electronPos(s.r, i - 1, s.count, s.phase).y"
            r="4.5"
            class="c4-electron"
          />
        </g>
        <text x="240" y="212" text-anchor="middle" class="c4-text" font-size="12">{{ valueLabel }}</text>
      </svg>

      <svg v-else-if="kind === 'bond'" viewBox="0 0 480 224" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="224" rx="14" class="c4-bg" />
        <text x="24" y="28" class="c4-muted" font-size="12">{{ spec.axis?.[0] ?? '原子 A' }}</text>
        <text x="456" y="28" text-anchor="end" class="c4-muted" font-size="12">{{ spec.axis?.[1] ?? '原子 B' }}</text>
        <line :x1="240 - bondOffset" y1="112" :x2="240 + bondOffset" y2="112" class="c4-bond" stroke-width="4" />
        <ellipse cx="240" cy="112" :rx="bondOffset * 0.62" :ry="24" class="c4-cloud" />
        <circle :cx="240 - bondOffset" cy="112" r="26" class="c4-atom-a" />
        <circle :cx="240 + bondOffset" cy="112" r="26" class="c4-atom-b" />
        <circle :cx="pairX" cy="112" r="6" class="c4-pair" />
        <circle :cx="480 - pairX" cy="112" r="6" class="c4-pair" />
        <text :x="240 - bondOffset" y="117" text-anchor="middle" class="c4-atom-text" font-size="11">A</text>
        <text :x="240 + bondOffset" y="117" text-anchor="middle" class="c4-atom-text" font-size="11">B</text>
        <text x="240" y="200" text-anchor="middle" class="c4-text" font-size="12">{{ activeTab.label }}　{{ valueLabel }}</text>
      </svg>

      <svg v-else-if="kind === 'crystal'" viewBox="0 0 480 224" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="224" rx="14" class="c4-bg" />
        <line x1="40" y1="112" x2="440" y2="112" class="c4-guide" stroke-dasharray="4 5" />
        <line x1="240" y1="18" x2="240" y2="206" class="c4-guide" stroke-dasharray="4 5" />
        <rect
          :x="240 - spacing - 12"
          :y="112 - spacing - 12"
          :width="spacing * 2 + 24"
          :height="spacing * 2 + 24"
          rx="8"
          class="c4-cell"
        />
        <circle
          v-for="(p, i) in lattice"
          :key="i"
          :cx="p.x"
          :cy="p.y"
          :r="i === highlightIndex ? 11 : 8"
          :class="i === highlightIndex ? 'c4-ion-on' : 'c4-ion'"
        />
        <text x="24" y="28" class="c4-muted" font-size="12">{{ spec.axis?.[0] ?? '微粒 A' }}</text>
        <text x="456" y="28" text-anchor="end" class="c4-muted" font-size="12">{{ spec.axis?.[1] ?? '微粒 B' }}</text>
        <text x="240" y="214" text-anchor="middle" class="c4-text" font-size="12">{{ valueLabel }}</text>
      </svg>

      <svg v-else viewBox="0 0 480 224" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="224" rx="14" class="c4-bg" />
        <text x="24" y="28" class="c4-muted" font-size="12">{{ spec.axis?.[0] ?? '碳链' }}</text>
        <text x="456" y="28" text-anchor="end" class="c4-muted" font-size="12">{{ spec.axis?.[1] ?? '官能团' }}</text>
        <line
          v-for="(c, i) in chain.slice(1)"
          :key="'b' + i"
          :x1="chain[i].x"
          :y1="chain[i].y"
          :x2="c.x"
          :y2="c.y"
          class="c4-chain-bond"
          stroke-width="4"
        />
        <circle v-for="(c, i) in chain" :key="'c' + i" :cx="c.x" :cy="c.y" r="13" class="c4-carbon" />
        <text v-for="(c, i) in chain" :key="'t' + i" :x="c.x" :y="c.y + 4" text-anchor="middle" class="c4-carbon-text" font-size="10">C</text>
        <circle :cx="probeX" :cy="probeY" r="6" class="c4-probe" />
        <text x="240" y="200" text-anchor="middle" class="c4-text" font-size="12">{{ activeTab.label }}　{{ valueLabel }}</text>
      </svg>
    </div>

    <div class="formula">{{ activeTab.formula }}</div>
    <div class="readout">{{ readout }}</div>

    <div class="slider-row">
      <label>
        {{ spec.slider.label }}
        <input
          v-model.number="sliderValue"
          type="range"
          :min="spec.slider.min"
          :max="spec.slider.max"
          :step="spec.slider.step"
        />
        <b>{{ valueLabel }}</b>
      </label>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
      <span class="readout">{{ Math.round(progress * 100) }}%</span>
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>
    <div class="row">
      <b>现象/结论</b>
      <span>{{ activeTab.note }}</span>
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
.c4-bg { fill: #0b1220; }
.c4-guide { stroke: #475569; }
.c4-orbit { stroke: #475569; fill: none; }
.c4-bond, .c4-chain-bond { stroke: #64748b; }
.c4-text { fill: #e2e8f0; }
.c4-muted { fill: #94a3b8; }
.c4-nucleus { fill: #ef4444; }
.c4-nucleus-text { fill: #ffffff; }
.c4-electron { fill: #60a5fa; }
.c4-cloud { fill: rgba(96, 165, 250, 0.22); }
.c4-atom-a { fill: #1d4ed8; opacity: 0.85; }
.c4-atom-b { fill: #b45309; opacity: 0.85; }
.c4-atom-text { fill: #ffffff; font-weight: 700; }
.c4-pair { fill: #fbbf24; }
.c4-cell { fill: none; stroke: #3b82f6; stroke-dasharray: 6 4; stroke-width: 2; }
.c4-ion { fill: #60a5fa; }
.c4-ion-on { fill: #f59e0b; }
.c4-carbon { fill: #334155; stroke: #94a3b8; stroke-width: 2; }
.c4-carbon-text { fill: #e2e8f0; }
.c4-probe { fill: #fbbf24; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; line-height: 1.65; }
.readout { display: inline-block; margin-top: 8px; font-size: 12px; color: #cbd5e1; padding: 4px 10px; border: 1px solid #334155; border-radius: 999px; background: #0f172a; }
.slider-row { margin: 10px 0 4px; }
.slider-row label { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 12.5px; color: #cbd5e1; }
.slider-row input[type='range'] { flex: 1; min-width: 140px; accent-color: #3b82f6; }
.slider-row b { color: #93c5fd; min-width: 76px; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.progress { height: 6px; border-radius: 999px; background: #0f172a; border: 1px solid #334155; margin-top: 6px; overflow: hidden; }
.progress i { display: block; height: 100%; background: #3b82f6; transition: width 0.08s linear; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.row b { color: #93c5fd; flex-shrink: 0; }
</style>
