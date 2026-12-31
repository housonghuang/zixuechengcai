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
const kind = computed(() => spec.value?.kind ?? 'energy')

/* 能量图坐标 */
const yStart = computed(() => (activeTab.value && activeTab.value.factor < 0 ? 160 : 84))
const yEnd = computed(() => (activeTab.value && activeTab.value.factor < 0 ? 84 : 160))
const humpY = computed(() => {
  const base = Math.min(yStart.value, yEnd.value)
  const lift = spec.value?.kind === 'energy' && props.lessonId === 'reaction-heat'
    ? sliderValue.value * 0.9
    : 34 + Math.abs(activeTab.value?.factor ?? 1) * 12
  return Math.max(26, base - lift)
})
const energyPath = computed(
  () => `M64 ${yStart.value} C140 ${yStart.value} 150 ${humpY.value} 220 ${humpY.value} C296 ${humpY.value} 310 ${yEnd.value} 400 ${yEnd.value}`
)
const markerPos = computed(() => {
  const x = 64 + progress.value * 336
  const t = progress.value
  const y = Math.abs(yStart.value - yEnd.value) < 1
    ? yStart.value - Math.sin(t * Math.PI) * (yStart.value - humpY.value) * 0.9
    : t < 0.5
      ? yStart.value + (humpY.value - yStart.value) * Math.sin((t / 0.5) * Math.PI / 2)
      : humpY.value + (yEnd.value - humpY.value) * (1 - Math.cos(((t - 0.5) / 0.5) * Math.PI / 2))
  return { x, y }
})

/* 速率/平衡柱状图 */
const factor = computed(() => activeTab.value?.factor ?? 1)
const rateScale = computed(() => {
  if (props.lessonId === 'reaction-rate' || props.lessonId === 'industrial-synthesis') {
    return Math.max(0.25, Math.min(2, sliderValue.value / 50))
  }
  return Math.max(0.25, Math.min(2, sliderValue.value / 5))
})
const reactH = computed(() => Math.max(16, Math.min(130, 78 * factor.value * rateScale.value)))
const prodH = computed(() => Math.max(12, Math.min(130, 78 * (2.2 - factor.value) * rateScale.value)))
const markerX = computed(() => 74 + progress.value * 352)

/* 溶液 pH 曲线 */
const curve = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const x = 64 + i * 17
    const p = i / 20
    const y = 180 - (20 + 140 / (1 + Math.exp(-(p - 0.5) * 10)) * factor.value) * 0.82
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${Math.max(24, Math.min(182, y)).toFixed(1)}`)
  }
  return pts.join(' ')
})
const valueLabel = computed(() => `${fmt(sliderValue.value)}${spec.value?.slider.unit ?? ''}`)
</script>

<template>
  <div v-if="spec && activeTab" class="player chem3-lab">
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
      <svg v-if="kind === 'energy'" viewBox="0 0 480 220" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="220" rx="14" class="c3-bg" />
        <line x1="56" y1="190" x2="440" y2="190" class="c3-axis" stroke-width="2" />
        <line x1="56" y1="26" x2="56" y2="190" class="c3-axis" stroke-width="2" />
        <text x="440" y="208" text-anchor="end" class="c3-muted" font-size="11">反应进程</text>
        <text x="30" y="110" transform="rotate(-90 30 110)" text-anchor="middle" class="c3-muted" font-size="11">能量</text>
        <line x1="64" :y1="yStart" x2="400" :y2="yStart" class="c3-guide" stroke-dasharray="5 5" />
        <line x1="64" :y1="yEnd" x2="400" :y2="yEnd" class="c3-guide" stroke-dasharray="5 5" />
        <text x="68" :y="yStart - 8" class="c3-text" font-size="12">{{ spec.axis?.[0] ?? '反应物' }}</text>
        <text x="396" :y="yEnd + 16" text-anchor="end" class="c3-text" font-size="12">{{ spec.axis?.[1] ?? '生成物' }}</text>
        <path :d="energyPath" fill="none" class="c3-curve" stroke-width="4" stroke-linecap="round" />
        <circle :cx="markerPos.x" :cy="markerPos.y" r="8" class="c3-marker" />
        <circle :cx="markerPos.x" :cy="markerPos.y" r="3" class="c3-marker-core" />
        <text x="428" :y="yStart + 4" class="c3-muted" font-size="11">始</text>
        <text x="428" :y="yEnd + 4" class="c3-muted" font-size="11">终</text>
      </svg>

      <svg v-else-if="kind === 'rate'" viewBox="0 0 480 220" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="220" rx="14" class="c3-bg" />
        <line x1="56" y1="186" x2="444" y2="186" class="c3-axis" stroke-width="2" />
        <line x1="56" y1="26" x2="56" y2="186" class="c3-axis" stroke-width="2" />
        <text x="444" y="206" text-anchor="end" class="c3-muted" font-size="11">{{ spec.axis?.[0] ?? '时间' }}</text>
        <text x="30" y="110" transform="rotate(-90 30 110)" text-anchor="middle" class="c3-muted" font-size="11">{{ spec.axis?.[1] ?? '含量' }}</text>
        <rect x="98" :y="186 - reactH" width="54" :height="reactH" rx="6" class="c3-bar-a" />
        <rect x="184" :y="186 - prodH" width="54" :height="prodH" rx="6" class="c3-bar-b" />
        <text x="125" y="204" text-anchor="middle" class="c3-text" font-size="11">反应物/条件 A</text>
        <text x="211" y="204" text-anchor="middle" class="c3-text" font-size="11">生成物/条件 B</text>
        <line x1="70" y1="112" x2="272" y2="112" class="c3-guide" stroke-dasharray="5 5" />
        <text x="278" y="116" class="c3-muted" font-size="11">条件变化后的相对量</text>
        <path
          :d="`M286 160 C320 160 330 ${150 - factor * 20} 372 ${150 - factor * 20} S420 ${130 + factor * 10} 448 ${130 + factor * 10}`"
          fill="none" class="c3-curve" stroke-width="3.5" stroke-linecap="round"
        />
        <circle :cx="markerX" :cy="160 - Math.sin(progress * Math.PI) * 26" r="7" class="c3-marker" />
        <circle :cx="markerX" :cy="160 - Math.sin(progress * Math.PI) * 26" r="2.5" class="c3-marker-core" />
      </svg>

      <svg v-else-if="kind === 'solution'" viewBox="0 0 480 220" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="220" rx="14" class="c3-bg" />
        <line x1="56" y1="186" x2="444" y2="186" class="c3-axis" stroke-width="2" />
        <line x1="56" y1="26" x2="56" y2="186" class="c3-axis" stroke-width="2" />
        <text x="444" y="206" text-anchor="end" class="c3-muted" font-size="11">{{ spec.axis?.[0] ?? '操作' }}</text>
        <text x="30" y="110" transform="rotate(-90 30 110)" text-anchor="middle" class="c3-muted" font-size="11">{{ spec.axis?.[1] ?? 'pH' }}</text>
        <path :d="curve" fill="none" class="c3-curve" stroke-width="3.5" stroke-linecap="round" />
        <line x1="64" y1="110" x2="404" y2="110" class="c3-guide" stroke-dasharray="4 5" />
        <text x="408" y="114" class="c3-muted" font-size="11">中性线</text>
        <rect x="112" y="52" width="86" height="112" rx="10" class="c3-beaker" />
        <rect x="118" :y="154 - Math.min(88, 14 + sliderValue * 2)" width="74" :height="Math.min(88, 14 + sliderValue * 2)" rx="6" class="c3-liquid" />
        <circle :cx="155" :cy="74 - Math.min(52, sliderValue * 1.4) + progress * 20" r="5" class="c3-drop" />
        <text x="155" y="186" text-anchor="middle" class="c3-text" font-size="11">{{ valueLabel }}</text>
        <circle :cx="markerX" :cy="180 - (markerX / 480) * 80 * factor" r="8" class="c3-marker" />
        <circle :cx="markerX" :cy="180 - (markerX / 480) * 80 * factor" r="3" class="c3-marker-core" />
      </svg>

      <svg v-else viewBox="0 0 480 220" role="img" :aria-label="spec.title">
        <rect x="0" y="0" width="480" height="220" rx="14" class="c3-bg" />
        <rect x="150" y="76" width="180" height="118" rx="14" class="c3-beaker" />
        <rect x="156" y="116" width="168" height="72" rx="8" class="c3-liquid" />
        <rect x="186" y="42" width="26" height="132" rx="6" class="c3-elec-a" />
        <rect x="268" y="42" width="26" height="132" rx="6" class="c3-elec-b" />
        <text x="199" y="32" text-anchor="middle" class="c3-text" font-size="12">{{ spec.axis?.[0] ?? '电极 1' }}</text>
        <text x="281" y="32" text-anchor="middle" class="c3-text" font-size="12">{{ spec.axis?.[1] ?? '电极 2' }}</text>
        <path d="M199 42 V18 H345 V42" fill="none" class="c3-wire" stroke-width="3" />
        <circle v-for="i in 4" :key="i" :cx="199 + ((progress + i * 0.25) % 1) * 146" cy="18" r="5" class="c3-electron" />
        <path d="M392 128 V188 M384 136 L392 126 L400 136" fill="none" class="c3-axis" stroke-width="2.5" />
        <text x="392" y="204" text-anchor="middle" class="c3-muted" font-size="11">e⁻ 流向</text>
        <rect x="374" y="112" width="36" height="8" rx="4" class="c3-guide" />
        <rect x="374" y="112" width="36" :height="8" rx="4" class="c3-bar-b" :opacity="0.25" />
        <text x="240" y="112" text-anchor="middle" class="c3-muted" font-size="11">{{ activeTab.label }}</text>
        <text x="240" y="176" text-anchor="middle" class="c3-muted" font-size="11">电子由负极/阳极流出，经导线流向正极/阴极</text>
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
.c3-bg { fill: #0b1220; }
.c3-axis, .c3-guide, .c3-wire { stroke: #475569; }
.c3-curve { stroke: #60a5fa; }
.c3-text { fill: #e2e8f0; }
.c3-muted { fill: #94a3b8; }
.c3-marker { fill: #f59e0b; opacity: 0.35; }
.c3-marker-core { fill: #ffffff; }
.c3-bar-a { fill: #3b82f6; }
.c3-bar-b { fill: #f59e0b; }
.c3-beaker { fill: rgba(30, 58, 138, 0.25); stroke: #64748b; stroke-width: 2; }
.c3-liquid { fill: rgba(59, 130, 246, 0.35); }
.c3-drop { fill: #60a5fa; }
.c3-elec-a { fill: #64748b; }
.c3-elec-b { fill: #b45309; }
.c3-electron { fill: #fbbf24; }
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
