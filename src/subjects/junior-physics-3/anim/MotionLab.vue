<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'length-time' | 'motion-desc' | 'speed' | 'avg-speed' | 'motion-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'length-time')
const headTitle = computed(() => props.title || '机械运动实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6000, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* ---------- 长度和时间测量 ---------- */
const lengthCm = ref(2.45)
const lengthShown = computed(() => (playing.value ? 1.5 + 2.8 * pingPong(t.value) : lengthCm.value))
const lengthX = computed(() => 100 + 70 * lengthShown.value)

/* ---------- 运动的描述 ---------- */
const refFrame = ref<'ground' | 'car'>('ground')
const carX = computed(() => 130 + 320 * (playing.value ? t.value : 0.35))
const treeShift = computed(() => (refFrame.value === 'car' ? -80 * (playing.value ? t.value : 0.35) : 0))

/* ---------- 速度 ---------- */
const distanceKm = ref(6)
const timeMin = ref(4)
const speedKmh = computed(() => distanceKm.value / (timeMin.value / 60))
const speedMs = computed(() => speedKmh.value / 3.6)
const overLimit = computed(() => speedKmh.value > 100)
const carRoadX = computed(() => 160 + 300 * (playing.value ? t.value : 0.25))

/* ---------- 测量平均速度 ---------- */
const fullTime = ref(5)
const halfTime = ref(3)
const safeHalf = computed(() => Math.min(halfTime.value, fullTime.value - 0.5))
const lowerTime = computed(() => fullTime.value - safeHalf.value)
const vFull = computed(() => 0.9 / fullTime.value)
const vHalf = computed(() => 0.45 / safeHalf.value)
const vLower = computed(() => 0.45 / lowerTime.value)
const carProgress = computed(() => (playing.value ? pingPong(t.value) : safeHalf.value / fullTime.value))

/* ---------- 运动图像 ---------- */
const graphT = ref(3)
const graphTShown = computed(() => (playing.value ? 6 * t.value : graphT.value))
const posA = computed(() => 2 * graphTShown.value)
const posB = computed(() => 1 * graphTShown.value)
const graphX = (s: number) => 100 + graphTShown.value * 70
const graphY = (s: number) => 190 - s * 15

const controls = computed(() => {
  switch (mode.value) {
    case 'length-time':
      return `物体右端读数 ${round(1 + lengthShown.value, 2).toFixed(2)} cm`
    case 'speed':
      return `v = ${distanceKm.value} km ÷ ${timeMin.value} min = ${round(speedKmh.value, 1)} km/h`
    case 'avg-speed':
      return `全程 v₁ = ${round(vFull.value, 3)} m/s；上半程 v₂ = ${round(vHalf.value, 3)} m/s；下半程 v₃ = ${round(vLower.value, 3)} m/s`
    case 'motion-topic':
      return `t = ${round(graphTShown.value, 1)} s：甲 ${round(posA.value, 1)} m，乙 ${round(posB.value, 1)} m`
    default:
      return refFrame.value === 'ground' ? '以地面为参照物：汽车运动，树木静止' : '以汽车为参照物：树木向后运动'
  }
})
</script>

<template>
  <div class="player p8-lab motion-lab">
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察物理量变化</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'length-time'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="刻度尺读数">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="80" y1="160" x2="580" y2="160" class="lab-axis" stroke-width="3" />
        <g class="lab-text" font-size="11">
          <text v-for="n in 11" :key="n" :x="80 + (n - 1) * 50" y="188" text-anchor="middle">{{ n - 1 }}.00</text>
        </g>
        <g class="lab-muted" stroke-width="2">
          <line v-for="n in 51" :key="n" :x1="80 + (n - 1) * 10" y1="160" :x2="80 + (n - 1) * 10" :y2="n % 10 === 1 ? 140 : n % 5 === 1 ? 146 : 151" />
        </g>
        <rect x="100" y="104" :width="lengthX - 100" height="34" rx="8" class="lab-blue-fill" opacity="0.82" />
        <text :x="(100 + lengthX) / 2" y="126" text-anchor="middle" font-size="13" fill="#0b1220">橡皮</text>
        <line x1="100" y1="82" x2="100" y2="142" class="lab-amber-stroke" stroke-dasharray="5 4" />
        <line :x1="lengthX" y1="82" :x2="lengthX" y2="142" class="lab-amber-stroke" stroke-dasharray="5 4" />
        <text x="120" y="70" font-size="12" class="lab-amber">1.00 cm</text>
        <text :x="lengthX + 8" y="70" font-size="12" class="lab-amber">{{ round(1 + lengthShown, 2).toFixed(2) }} cm</text>
        <text x="320" y="216" text-anchor="middle" font-size="13" class="lab-green">长度 = {{ round(lengthShown, 2).toFixed(2) }} cm（分度值 1 mm，估读到 0.01 cm）</text>
      </svg>
    </div>

    <div v-else-if="mode === 'motion-desc'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="运动的描述">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="40" y1="176" x2="600" y2="176" class="lab-axis" stroke-width="4" />
        <g :transform="`translate(${treeShift} 0)`">
          <rect x="470" y="70" width="16" height="88" class="lab-green-fill" />
          <circle cx="478" cy="62" r="30" class="lab-green-fill" opacity="0.75" />
          <rect x="80" y="112" width="36" height="46" class="lab-muted-fill" />
          <rect x="86" y="120" width="10" height="12" class="lab-bg" />
          <rect x="100" y="120" width="10" height="12" class="lab-bg" />
          <text x="98" y="204" text-anchor="middle" font-size="12" class="lab-muted">房屋/树木</text>
        </g>
        <g :transform="`translate(${carX} 0)`">
          <rect x="0" y="128" width="112" height="36" rx="12" class="lab-blue-fill" />
          <path d="M22,128 L38,104 L82,104 L98,128 Z" class="lab-blue-fill" opacity="0.8" />
          <circle cx="28" cy="166" r="11" class="lab-panel-fill" stroke-width="3" />
          <circle cx="86" cy="166" r="11" class="lab-panel-fill" stroke-width="3" />
          <text x="56" y="152" text-anchor="middle" font-size="12" fill="#0b1220">汽车</text>
        </g>
        <text x="320" y="38" text-anchor="middle" font-size="14" class="lab-amber">
          {{ refFrame === 'ground' ? '参照物：地面 → 汽车位置变化，是运动的' : '参照物：汽车 → 树木/房屋位置后退，是运动的' }}
        </text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="lab-muted">同一运动选择不同参照物，描述可能不同（运动和静止的相对性）</text>
      </svg>
    </div>

    <div v-else-if="mode === 'speed'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="速度计算">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <circle cx="90" cy="74" r="42" fill="none" class="lab-red-stroke" stroke-width="7" />
        <text x="90" y="83" text-anchor="middle" font-size="25" class="lab-red">100</text>
        <text x="90" y="132" text-anchor="middle" font-size="11" class="lab-muted">限速 100 km/h</text>
        <rect x="420" y="42" width="150" height="64" rx="10" class="lab-panel-fill" stroke-width="2" />
        <text x="495" y="68" text-anchor="middle" font-size="13" class="lab-text">前方 {{ distanceKm }} km</text>
        <text x="495" y="90" text-anchor="middle" font-size="12" class="lab-amber">用时 {{ timeMin }} min</text>
        <line x1="40" y1="166" x2="600" y2="166" class="lab-axis" stroke-width="4" />
        <g :transform="`translate(${carRoadX} 0)`">
          <rect x="0" y="138" width="86" height="28" rx="10" class="lab-blue-fill" />
          <circle cx="22" cy="168" r="9" class="lab-panel-fill" stroke-width="3" />
          <circle cx="64" cy="168" r="9" class="lab-panel-fill" stroke-width="3" />
          <text x="43" y="157" text-anchor="middle" font-size="11" fill="#0b1220">汽车</text>
        </g>
        <text x="320" y="206" text-anchor="middle" font-size="13" :class="overLimit ? 'lab-red' : 'lab-green'">
          v = {{ round(speedKmh, 1) }} km/h = {{ round(speedMs, 1) }} m/s → {{ overLimit ? '超速' : '未超速' }}
        </text>
      </svg>
    </div>

    <div v-else-if="mode === 'avg-speed'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="测量平均速度">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M80,190 L570,190 L570,48 Z" fill="none" class="lab-axis" stroke-width="3" />
        <line x1="325" y1="115" x2="325" y2="190" class="lab-muted" stroke-dasharray="5 4" />
        <line x1="470" y1="78" x2="470" y2="190" class="lab-amber-stroke" stroke-width="4" />
        <text x="500" y="88" font-size="11" class="lab-amber">金属片</text>
        <g :transform="`translate(${150 + 370 * carProgress} ${170 - 130 * carProgress})`">
          <rect x="0" y="0" width="56" height="22" rx="7" class="lab-blue-fill" />
          <circle cx="12" cy="25" r="6" class="lab-panel-fill" stroke-width="2" />
          <circle cx="44" cy="25" r="6" class="lab-panel-fill" stroke-width="2" />
        </g>
        <text x="120" y="72" font-size="11" class="lab-green">v₂（上半程）= {{ round(vHalf, 3) }} m/s</text>
        <text x="330" y="42" font-size="11" class="lab-amber">v₁（全程）= {{ round(vFull, 3) }} m/s</text>
        <text x="430" y="72" font-size="11" class="lab-blue">v₃（下半程）= {{ round(vLower, 3) }} m/s</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="lab-muted">坡度小便于计时；下半程时间 = 全程时间 − 上半程时间</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="s-t图像">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="90" y1="190" x2="560" y2="190" class="lab-axis" stroke-width="2" />
        <line x1="90" y1="190" x2="90" y2="36" class="lab-axis" stroke-width="2" />
        <text x="548" y="214" font-size="12" class="lab-muted">t/s</text>
        <text x="62" y="42" font-size="12" class="lab-muted">s/m</text>
        <g class="lab-muted" stroke-width="1">
          <line x1="90" y1="190" x2="90" y2="36" stroke-dasharray="3 4" />
        </g>
        <text x="500" y="212" font-size="11" class="lab-muted">6 s</text>
        <text x="60" y="122" font-size="11" class="lab-amber">6</text>
        <text x="60" y="80" font-size="11" class="lab-blue">12</text>
        <line x1="90" y1="190" x2="510" y2="40" class="lab-blue-stroke" stroke-width="3" />
        <line x1="90" y1="190" x2="510" y2="100" class="lab-amber-stroke" stroke-width="3" />
        <text x="520" y="42" font-size="13" class="lab-blue">甲（v = 2 m/s）</text>
        <text x="520" y="102" font-size="13" class="lab-amber">乙（v = 1 m/s）</text>
        <line :x1="graphX(posA / 2)" :y1="graphY(posA)" x2="90" :y2="graphY(posA)" class="lab-blue-stroke" stroke-dasharray="4 4" />
        <circle :cx="graphX(graphTShown)" :cy="graphY(posA)" r="7" class="lab-blue-fill" />
        <circle :cx="graphX(graphTShown)" :cy="graphY(posB)" r="7" class="lab-amber-fill" />
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">过原点的倾斜直线表示匀速直线运动，图线越陡速度越大</text>
      </svg>
    </div>

    <div class="readout"><span>{{ controls }}</span></div>

    <div v-if="mode === 'length-time'" class="sliders">
      <label>物体长度（cm）<input v-model.number="lengthCm" type="range" min="1.5" max="4.3" step="0.01" /></label>
    </div>
    <div v-else-if="mode === 'motion-desc'" class="picks">
      <button type="button" :class="{ on: refFrame === 'ground' }" @click="refFrame = 'ground'">以地面为参照物</button>
      <button type="button" :class="{ on: refFrame === 'car' }" @click="refFrame = 'car'">以汽车为参照物</button>
    </div>
    <div v-else-if="mode === 'speed'" class="sliders">
      <label>路程 s（km）<input v-model.number="distanceKm" type="range" min="1" max="20" step="1" /></label>
      <label>时间 t（min）<input v-model.number="timeMin" type="range" min="1" max="20" step="1" /></label>
    </div>
    <div v-else-if="mode === 'avg-speed'" class="sliders">
      <label>全程时间 t₁（s）<input v-model.number="fullTime" type="range" min="3" max="8" step="0.5" /></label>
      <label>上半程时间 t₂（s）<input v-model.number="halfTime" type="range" min="2" max="4.5" step="0.1" /></label>
    </div>
    <div v-else class="sliders">
      <label>时刻 t（s）<input v-model.number="graphT" type="range" min="0" max="6" step="0.1" /></label>
    </div>
  </div>
</template>
