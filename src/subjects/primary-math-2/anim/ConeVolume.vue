<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const PI = 3.14
const K = 18
const RATIO_Y = 0.22
const GROUND_Y = 296
const CONE_CX = 165
const CYL_CX = 430
const DURATION = 8

const r = ref(3)
const h = ref(6)
const progress = ref(0)
const playing = ref(false)
const { speed } = usePlaybackSpeed()
let raf = 0
let last = 0

const R = computed(() => r.value * K)
const H = computed(() => h.value * K)
const topY = computed(() => GROUND_Y - H.value)
const ry = computed(() => R.value * RATIO_Y)
const Sbase = computed(() => PI * r.value * r.value)
const Vcyl = computed(() => Sbase.value * h.value)
const Vcone = computed(() => Vcyl.value / 3)

function fmt(n: number) {
  return String(Number(n.toFixed(2)))
}

const state = computed(() => {
  const p = progress.value
  if (p <= 0) return { idx: 0, local: 0, coneFill: 0, cylFill: 0, pouring: false, stream: 0 }
  if (p >= 1) return { idx: 2, local: 1, coneFill: 0, cylFill: 1, pouring: false, stream: 1 }
  const cycle = p * 3
  const idx = Math.min(2, Math.floor(cycle))
  const local = Math.min(1, cycle - idx)
  let coneFill = 0
  let cylFill = idx / 3
  let pouring = false
  let stream = 0
  if (local < 0.22) {
    coneFill = local / 0.22
  } else if (local < 0.85) {
    const q = (local - 0.22) / 0.63
    coneFill = 1 - q
    cylFill = (idx + q) / 3
    pouring = true
    stream = q
  } else {
    coneFill = 0
    cylFill = (idx + 1) / 3
  }
  return { idx, local, coneFill, cylFill, pouring, stream }
})

const coneWaterTop = computed(() => GROUND_Y - state.value.coneFill * H.value)
const coneWaterRadius = computed(() => R.value * (1 - state.value.coneFill))
const cylWaterTop = computed(() => GROUND_Y - state.value.cylFill * H.value)

const streamStart = computed(() => ({
  x: CONE_CX + R.value * 0.45,
  y: topY.value + H.value * 0.45
}))
const streamEnd = computed(() => ({
  x: CYL_CX - R.value * 0.45,
  y: topY.value + ry.value * 0.2
}))
const streamControl = computed(() => ({
  x: (streamStart.value.x + streamEnd.value.x) / 2,
  y: Math.min(streamStart.value.y, topY.value) - 28
}))

function bezier(u: number) {
  const p0 = streamStart.value
  const p1 = streamControl.value
  const p2 = streamEnd.value
  const a = (1 - u) * (1 - u)
  const b = 2 * (1 - u) * u
  const c = u * u
  return {
    x: a * p0.x + b * p1.x + c * p2.x,
    y: a * p0.y + b * p1.y + c * p2.y
  }
}

const droplets = computed(() => {
  if (!state.value.pouring) return []
  return Array.from({ length: 5 }, (_, i) => {
    const u = (state.value.stream * 2 + i / 5) % 1
    return bezier(u)
  })
})

const streamPath = computed(() => {
  const p0 = streamStart.value
  const p1 = streamControl.value
  const p2 = streamEnd.value
  return `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
})

const coneBodyPath = computed(() => {
  const cx = CONE_CX
  const Rv = R.value
  const yv = ry.value
  return `M ${cx} ${topY.value} L ${cx + Rv} ${GROUND_Y} A ${Rv} ${yv} 0 0 1 ${cx - Rv} ${GROUND_Y} Z`
})

const cylinderBodyPath = computed(() => {
  const xl = CYL_CX - R.value
  const xr = CYL_CX + R.value
  return `M ${xl} ${topY.value} L ${xl} ${GROUND_Y} A ${R.value} ${ry.value} 0 0 0 ${xr} ${GROUND_Y} L ${xr} ${topY.value}`
})

const phaseText = computed(() => {
  const p = progress.value
  if (p <= 0) return '点击「播放」，用等底等高的圆锥容器向圆柱容器倒水（或沙子）'
  if (p >= 1) return '3 次正好倒满：圆锥体积是等底等高圆柱体积的 1/3'
  const s = state.value
  if (s.local < 0.22) return `第 ${s.idx + 1} 次：把圆锥容器装满`
  if (s.local < 0.85) return `第 ${s.idx + 1} 次：把圆锥里的水倒入圆柱容器`
  return `第 ${s.idx + 1} 次倒完，圆柱已经装了 ${s.idx + 1}/3`
})

const resultText = computed(() => {
  if (progress.value < 0.99) return ''
  return `V锥 = 1/3 V柱 = 1/3 Sh = 1/3 × ${fmt(Sbase.value)} × ${fmt(h.value)} = ${fmt(Vcone.value)} cm³`
})

const formulaText = computed(() => {
  return `V柱 = Sh = ${fmt(Vcyl.value)} cm³；V锥 = 1/3 Sh = 1/3 πr²h = ${fmt(Vcone.value)} cm³`
})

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

function showAll() {
  stop()
  progress.value = 1
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player cone-volume">
    <div class="head">
      <span class="title">圆锥的体积 · 等底等高实验推导</span>
      <span class="sub">等底等高的圆锥和圆柱，圆锥装满水倒 3 次正好把圆柱倒满</span>
    </div>

    <div class="stage">
      <svg viewBox="0 0 640 380" role="img" aria-label="圆锥体积等底等高实验推导动画">
        <defs>
          <clipPath id="cnv-cone-clip">
            <path :d="coneBodyPath" />
          </clipPath>
          <clipPath id="cnv-cylinder-clip">
            <path :d="cylinderBodyPath" />
          </clipPath>
        </defs>

        <text x="16" y="26" class="cnv-text cnv-muted" font-size="12.5">{{ phaseText }}</text>
        <text v-if="resultText" x="16" y="48" class="cnv-text cnv-accent" font-size="12.5">{{ resultText }}</text>

        <line :x1="CONE_CX - R - 24" :y1="topY" :x2="CYL_CX + R + 24" :y2="topY" class="cnv-guide" stroke-width="1" stroke-dasharray="5 5" />
        <line :x1="CONE_CX - R - 24" :y1="GROUND_Y" :x2="CYL_CX + R + 24" :y2="GROUND_Y" class="cnv-guide" stroke-width="1" stroke-dasharray="5 5" />
        <text :x="(CONE_CX + CYL_CX) / 2" :y="topY - 8" text-anchor="middle" class="cnv-text cnv-muted" font-size="11.5">等高</text>
        <text :x="(CONE_CX + CYL_CX) / 2" :y="GROUND_Y + 34" text-anchor="middle" class="cnv-text cnv-muted" font-size="11.5">等底（底面半径都是 r）</text>

        <!-- 圆锥容器 -->
        <path :d="coneBodyPath" class="cnv-vessel" />
        <g v-if="state.coneFill > 0.001" clip-path="url(#cnv-cone-clip)">
          <rect :x="CONE_CX - R" :y="coneWaterTop" :width="R * 2" :height="GROUND_Y + ry - coneWaterTop + 4" class="cnv-water" />
        </g>
        <ellipse
          v-if="state.coneFill > 0.001"
          :cx="CONE_CX"
          :cy="coneWaterTop"
          :rx="coneWaterRadius"
          :ry="ry * (1 - state.coneFill)"
          class="cnv-water-surface"
        />
        <ellipse :cx="CONE_CX" :cy="GROUND_Y" :rx="R" :ry="ry" class="cnv-vessel-rim" />
        <text :x="CONE_CX" :y="GROUND_Y + ry + 20" text-anchor="middle" class="cnv-text cnv-muted" font-size="11.5">圆锥容器</text>

        <!-- 圆柱容器 -->
        <path :d="cylinderBodyPath" class="cnv-vessel" />
        <g v-if="state.cylFill > 0.001" clip-path="url(#cnv-cylinder-clip)">
          <rect
            :x="CYL_CX - R"
            :y="cylWaterTop"
            :width="R * 2"
            :height="GROUND_Y + ry - cylWaterTop + 4"
            class="cnv-water"
          />
        </g>
        <ellipse
          v-if="state.cylFill > 0.001"
          :cx="CYL_CX"
          :cy="cylWaterTop"
          :rx="R"
          :ry="ry"
          class="cnv-water-surface"
        />
        <line :x1="CYL_CX - R" :y1="GROUND_Y - H / 3" :x2="CYL_CX + R" :y2="GROUND_Y - H / 3" class="cnv-mark" stroke-width="1" stroke-dasharray="4 4" />
        <line :x1="CYL_CX - R" :y1="GROUND_Y - (H * 2) / 3" :x2="CYL_CX + R" :y2="GROUND_Y - (H * 2) / 3" class="cnv-mark" stroke-width="1" stroke-dasharray="4 4" />
        <ellipse :cx="CYL_CX" :cy="GROUND_Y" :rx="R" :ry="ry" class="cnv-vessel-rim" />
        <ellipse :cx="CYL_CX" :cy="topY" :rx="R" :ry="ry" class="cnv-vessel-rim cnv-vessel-top" />
        <text :x="CYL_CX" :y="GROUND_Y + ry + 20" text-anchor="middle" class="cnv-text cnv-muted" font-size="11.5">圆柱容器</text>

        <template v-if="state.pouring">
          <path :d="streamPath" fill="none" class="cnv-stream" stroke-width="3" stroke-dasharray="8 6" opacity="0.6" />
          <circle v-for="(d, i) in droplets" :key="i" :cx="d.x" :cy="d.y" r="3.2" class="cnv-drop" />
        </template>
      </svg>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <button type="button" @click="showAll">⏭ 一键倒满</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>

    <div class="readout">
      <span>r = {{ fmt(r) }} cm</span>
      <span>h = {{ fmt(h) }} cm</span>
      <span>底面积 S = πr² = {{ fmt(Sbase) }} cm²</span>
      <span>V柱 = Sh = {{ fmt(Vcyl) }} cm³</span>
      <span>V锥 = 1/3 Sh = {{ fmt(Vcone) }} cm³</span>
    </div>

    <div class="sliders">
      <label>
        <span>底面半径 r = {{ fmt(r) }} cm</span>
        <input v-model.number="r" type="range" min="1" max="4" step="0.5" aria-label="底面半径" @input="reset" />
      </label>
      <label>
        <span>圆锥、圆柱的高 h = {{ fmt(h) }} cm</span>
        <input v-model.number="h" type="range" min="3" max="8" step="0.5" aria-label="高" @input="reset" />
      </label>
    </div>

    <div class="formula">{{ formulaText }}</div>

    <p class="note">
      准备等底等高的圆柱和圆锥容器：圆锥装满水（或沙子）倒入圆柱，倒 3 次正好把圆柱装满。所以等底等高时，圆柱的体积是圆锥的 3 倍，圆锥的体积＝1/3×圆柱的体积＝1/3×底面积×高，用字母表示 V＝1/3Sh＝1/3πr²h。注意：只有等底等高时才有这个 1/3 关系，计算时千万别忘记乘 1/3。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 8px; }
.stage svg { display: block; width: 100%; height: auto; background: #0b1220; }
.cnv-text { fill: #cbd5e1; }
.cnv-muted { fill: #94a3b8; }
.cnv-accent { fill: #fbbf24; }
.cnv-guide { stroke: #64748b; }
.cnv-mark { stroke: #94a3b8; opacity: 0.5; }
.cnv-vessel { fill: rgba(30, 41, 59, 0.65); stroke: #94a3b8; stroke-width: 2; }
.cnv-vessel-rim { fill: none; stroke: #94a3b8; stroke-width: 2; }
.cnv-vessel-top { fill: rgba(15, 23, 42, 0.55); }
.cnv-water { fill: rgba(56, 189, 248, 0.55); }
.cnv-water-surface { fill: rgba(125, 211, 252, 0.75); stroke: #38bdf8; stroke-width: 1.2; }
.cnv-stream { stroke: #7dd3fc; }
.cnv-drop { fill: #7dd3fc; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.progress { height: 6px; border-radius: 999px; background: #0f172a; border: 1px solid #334155; margin-top: 6px; overflow: hidden; }
.progress i { display: block; height: 100%; background: #3b82f6; transition: width 0.08s linear; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 180px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 13.5px; color: #fbbf24; line-height: 1.65; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
