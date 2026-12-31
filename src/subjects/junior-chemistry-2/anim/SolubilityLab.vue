<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

interface Solute {
  id: string
  name: string
  formula: string
  cls: string
  points: [number, number][]
  tip: string
}
const solutes: Solute[] = [
  {
    id: 'kno3',
    name: '硝酸钾',
    formula: 'KNO₃',
    cls: 'jc-line-warn',
    points: [[0, 13.3], [10, 20.9], [20, 31.6], [30, 45.8], [40, 63.9], [50, 85.5], [60, 110], [70, 138], [80, 169], [90, 202], [100, 246]],
    tip: 'KNO₃ 溶解度随温度升高显著增大，提纯 KNO₃ 用降温结晶（冷却热饱和溶液）'
  },
  {
    id: 'nacl',
    name: '氯化钠',
    formula: 'NaCl',
    cls: 'jc-line-good',
    points: [[0, 35.7], [20, 36.0], [40, 36.6], [60, 37.3], [80, 38.4], [100, 39.8]],
    tip: 'NaCl 溶解度受温度影响很小，提纯 NaCl 用蒸发结晶'
  },
  {
    id: 'nh4cl',
    name: '氯化铵',
    formula: 'NH₄Cl',
    cls: 'jc-line-accent',
    points: [[0, 29.4], [20, 37.2], [40, 45.8], [60, 55.2], [80, 65.6], [100, 77.3]],
    tip: 'NH₄Cl 溶解度随温度升高明显增大，可用降温结晶'
  },
  {
    id: 'caoh2',
    name: '氢氧化钙',
    formula: 'Ca(OH)₂',
    cls: 'jc-line-bad',
    points: [[0, 0.185], [20, 0.165], [40, 0.141], [60, 0.116], [80, 0.094], [100, 0.077]],
    tip: 'Ca(OH)₂ 溶解度很小，且随温度升高而减小，升温会析出固体'
  }
]

const X0 = 62
const XW = 282
const Y0 = 282
const YH = 180
const S_MAX = 260

const soluteId = ref('kno3')
const temp = ref(20)
const water = ref(100)
const mass = ref(20)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6000
let raf = 0
let last = 0

function solub(s: Solute, t: number): number {
  const pts = s.points
  if (t <= pts[0][0]) return pts[0][1]
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const t0 = pts[i - 1][0]
      const s0 = pts[i - 1][1]
      const t1 = pts[i][0]
      const s1 = pts[i][1]
      return s0 + ((s1 - s0) * (t - t0)) / (t1 - t0)
    }
  }
  return pts[pts.length - 1][1]
}
function sx(t: number) {
  return X0 + (t / 100) * XW
}
function sy(s: number) {
  return Y0 - (Math.min(s, S_MAX) / S_MAX) * YH
}
function fmt(v: number) {
  return v < 1 ? v.toFixed(3) : v.toFixed(1)
}

const p = computed(() => progress.value / 100)
const cur = computed(() => solutes.find((s) => s.id === soluteId.value)!)
const sVal = computed(() => solub(cur.value, temp.value))
const capacity = computed(() => (sVal.value * water.value) / 100)
const dissolved = computed(() => Math.min(mass.value, capacity.value))
const undissolved = computed(() => Math.max(0, mass.value - dissolved.value))
const rest = computed(() => Math.max(0, capacity.value - mass.value))
const omega = computed(() => (dissolved.value <= 0 ? 0 : (dissolved.value / (dissolved.value + water.value)) * 100))
const state = computed(() => {
  if (undissolved.value > 0.01) return '饱和溶液（有未溶固体）'
  if (mass.value >= capacity.value - 0.05) return '恰好饱和'
  return '不饱和溶液'
})
const stateClass = computed(() => (undissolved.value > 0.01 ? 'jc-bad' : state.value === '恰好饱和' ? 'jc-warn' : 'jc-good'))
const amountPer100 = computed(() => (water.value > 0 ? (mass.value / water.value) * 100 : 0))
const showAmountLine = computed(() => amountPer100.value <= S_MAX)
const crystalCount = computed(() => Math.min(9, Math.round(undissolved.value / 3)))
const curves = computed(() =>
  solutes.map((s) => ({
    ...s,
    path: s.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt[0]).toFixed(1)} ${sy(pt[1]).toFixed(1)}`).join(' '),
    active: s.id === soluteId.value
  }))
)
const point = computed(() => ({ x: sx(temp.value), y: sy(sVal.value) }))
const pointLabel = computed(() => {
  if (temp.value > 62) return { x: point.value.x - 8, anchor: 'end' }
  return { x: point.value.x + 8, anchor: 'start' }
})
const solventLabel = computed(() => (undissolved.value > 0.01 ? '饱和溶液' : '不饱和'))
const sweep = computed(() => {
  const t = p.value * 100
  return { t, x: sx(t), y: sy(solub(cur.value, t)), s: solub(cur.value, t) }
})
const yTicks = [0, 50, 100, 150, 200, 250]
const xTicks = [0, 20, 40, 60, 80, 100]

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function pick(id: string) {
  soluteId.value = id
  mass.value = 20
  water.value = 100
  progress.value = 0
}
function addSolute() {
  mass.value = Math.min(260, mass.value + 10)
  progress.value = 0
}
function addWater() {
  water.value = Math.min(300, water.value + 100)
  progress.value = 0
}
function evaporate() {
  water.value = Math.max(20, water.value - 50)
  progress.value = 0
}
function cool() {
  temp.value = Math.max(0, temp.value - 20)
  progress.value = 0
}
function heat() {
  temp.value = Math.min(100, temp.value + 20)
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  soluteId.value = 'kno3'
  temp.value = 20
  water.value = 100
  mass.value = 20
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9d-lab">
    <div class="head">
      <span class="title">溶解度：溶解度曲线与结晶</span>
      <span class="sub">拖动温度滑块读取溶解度，点选溶质对比曲线，用加溶质、加水、蒸发、降温按钮实现饱和与结晶</span>
    </div>

    <div class="picks">
      <button v-for="s in solutes" :key="s.id" type="button" :class="{ on: soluteId === s.id }" @click="pick(s.id)">{{ s.name }} {{ s.formula }}</button>
    </div>
    <div class="picks">
      <button type="button" @click="addSolute">加入溶质 +10 g</button>
      <button type="button" @click="addWater">加水 +100 g</button>
      <button type="button" @click="evaporate">蒸发水 −50 g</button>
      <button type="button" @click="cool">降温 20 ℃</button>
      <button type="button" @click="heat">升温 20 ℃</button>
    </div>
    <div class="sliders">
      <label>
        <span>温度 T / ℃</span>
        <input v-model.number="temp" type="range" min="0" max="100" step="1" />
        <span class="val">{{ temp }} ℃</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="硝酸钾、氯化钠、氯化铵、氢氧化钙溶解度曲线及饱和溶液与结晶交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">溶解度曲线：{{ cur.name }}（{{ cur.formula }}）· {{ state }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="10.5">{{ playing ? `扫描 ${sweep.t.toFixed(0)} ℃：S = ${fmt(sweep.s)} g` : `T = ${temp} ℃，S = ${fmt(sVal)} g` }}</text>

      <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
      <text x="28" y="90" class="jc-muted" font-size="10">溶解度/g（每 100 g 水达到饱和时溶解的溶质质量）</text>

      <line v-for="t in yTicks" :key="'y' + t" :x1="X0" :y1="sy(t)" :x2="X0 + XW" :y2="sy(t)" class="jc-dash" opacity="0.45" />
      <line v-for="t in xTicks" :key="'x' + t" :x1="sx(t)" :y1="Y0 - YH" :x2="sx(t)" :y2="Y0" class="jc-dash" opacity="0.45" />
      <line :x1="X0" :y1="Y0" :x2="X0 + XW" :y2="Y0" class="jc-line-muted" />
      <line :x1="X0" :y1="Y0" :x2="X0" :y2="Y0 - YH" class="jc-line-muted" />
      <text v-for="t in yTicks" :key="'yt' + t" :x="X0 - 6" :y="sy(t) + 3" text-anchor="end" class="jc-muted" font-size="8.5">{{ t }}</text>
      <text v-for="t in xTicks" :key="'xt' + t" :x="sx(t)" :y="Y0 + 12" text-anchor="middle" class="jc-muted" font-size="8.5">{{ t }}</text>
      <text :x="X0 + XW" :y="Y0 + 22" text-anchor="end" class="jc-muted" font-size="8.5">温度 / ℃</text>

      <path v-for="c in curves" :key="c.id" :d="c.path" :class="c.cls" :opacity="c.active ? 1 : 0.35" :stroke-width="c.active ? 3 : 1.6" />

      <g>
        <rect x="70" y="100" width="122" height="66" rx="7" class="jc-panel" opacity="0.9" />
        <g v-for="(c, i) in curves" :key="'lg' + c.id">
          <line x1="78" :y1="113 + i * 14" x2="96" :y2="113 + i * 14" :class="c.cls" :opacity="c.active ? 1 : 0.4" />
          <text x="102" :y="116 + i * 14" :class="c.active ? 'jc-title' : 'jc-muted'" font-size="8.5">{{ c.formula }} {{ c.name }}</text>
        </g>
      </g>

      <line :x1="X0" :y1="point.y" :x2="point.x" :y2="point.y" class="jc-line-accent" />
      <line :x1="point.x" :y1="point.y" :x2="point.x" :y2="Y0" class="jc-line-accent" />
      <circle :cx="point.x" :cy="point.y" r="5" class="jc-dot-warn" />
      <text :x="pointLabel.x" :y="Math.max(98, point.y - 8)" :text-anchor="pointLabel.anchor" class="jc-warn" font-size="9" font-weight="700">({{ temp }} ℃, {{ fmt(sVal) }} g)</text>

      <template v-if="showAmountLine">
        <line :x1="X0" :y1="sy(amountPer100)" :x2="X0 + XW" :y2="sy(amountPer100)" class="jc-line-bad" stroke-dasharray="5 4" />
        <text :x="X0 + 6" :y="sy(amountPer100) - 4" class="jc-bad" font-size="8.5">实际加入量 {{ amountPer100.toFixed(1) }} g / 100 g 水</text>
      </template>

      <circle :cx="sweep.x" :cy="sweep.y" r="4" class="jc-dot-accent" :opacity="playing ? 1 : 0" />

      <rect x="356" y="150" width="66" height="132" rx="10" class="jc-glass" />
      <rect x="360" y="192" width="58" height="86" rx="7" class="jc-water" />
      <g v-for="i in 9" :key="i">
        <circle
          :cx="366 + ((i * 13) % 46)"
          :cy="270 - ((i % 3) * 5)"
          r="3.4"
          class="jc-dot-warn"
          :opacity="i <= crystalCount ? 1 : 0"
        />
      </g>
      <text x="389" y="168" text-anchor="middle" class="jc-muted" font-size="8.5">{{ solventLabel }}</text>
      <text x="389" y="304" text-anchor="middle" :class="undissolved > 0.01 ? 'jc-bad' : 'jc-good'" font-size="8.5">{{ undissolved > 0.01 ? `析出 ${undissolved.toFixed(1)} g` : '无固体析出' }}</text>

      <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">{{ cur.name }}（{{ cur.formula }}）</text>
      <text x="460" y="116" class="jc-title" font-size="10.5">曲线读数</text>
      <text x="460" y="134" class="jc-txt" font-size="10">温度 T = {{ temp }} ℃</text>
      <text x="460" y="151" class="jc-warn" font-size="10" font-weight="700">溶解度 S = {{ fmt(sVal) }} g / 100 g 水</text>
      <text x="460" y="174" class="jc-title" font-size="10.5">溶液组成</text>
      <text x="460" y="191" class="jc-txt" font-size="9.5">水 {{ water }} g，加入溶质 {{ mass }} g</text>
      <text x="460" y="207" class="jc-txt" font-size="9.5">最多溶解 {{ fmt(capacity) }} g，已溶 {{ fmt(dissolved) }} g</text>
      <text x="460" y="230" :class="stateClass" font-size="11.5" font-weight="700">{{ state }}</text>
      <text x="460" y="248" class="jc-muted" font-size="9.5">{{ undissolved > 0.01 ? `析出固体 ${undissolved.toFixed(1)} g` : `还能再溶解 ${rest.toFixed(1)} g` }}</text>
      <text x="460" y="270" class="jc-title" font-size="10.5">溶质质量分数</text>
      <text x="460" y="288" class="jc-txt" font-size="10">ω = {{ omega.toFixed(1) }}%（溶解部分）</text>
      <text x="460" y="306" class="jc-muted" font-size="9">饱和时 ω = S / (100 + S) × 100%</text>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">{{ cur.tip }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">饱和溶液 ⇄ 不饱和溶液：加溶质、蒸发水、降温可使其饱和；加水、升温可使其变为不饱和。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ cur.formula }} · T = {{ temp }} ℃ · S = {{ fmt(sVal) }} g · {{ state }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="undissolved > 0.01 ? 'bad' : state === '恰好饱和' ? 'warn' : 'ok'">
      <b>状态判断：</b>
      <span>{{ temp }} ℃ 时 {{ cur.formula }} 的溶解度为 {{ fmt(sVal) }} g，{{ water }} g 水最多溶解 {{ fmt(capacity) }} g；实际加入 {{ mass }} g，{{ undissolved > 0.01 ? `有 ${undissolved.toFixed(1)} g 未溶解，溶液饱和，可通过降温结晶或蒸发结晶析出` : `全部溶解，还可再溶解 ${rest.toFixed(1)} g，属于不饱和溶液` }}。</span>
    </div>
    <div class="callout">
      <b>结晶方法：</b>{{ cur.formula }}——{{ cur.tip }}。KNO₃ 中混有少量 NaCl 用降温结晶；NaCl 中混有少量 KNO₃ 用蒸发结晶。
    </div>
    <div class="note">
      固体溶解度：在一定温度下，某固态物质在 100 g 溶剂里达到饱和状态时所溶解的质量，单位是 g。大多数固体物质的溶解度随温度升高而增大（如 KNO₃、NH₄Cl），NaCl 受温度影响很小，Ca(OH)₂ 的溶解度随温度升高而减小。气体溶解度随温度升高而减小、随压强增大而增大。
    </div>
  </div>
</template>
