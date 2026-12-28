<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const PI = 3.14
const K = 22
const KZ = 0.45
const GROUND_Y = 255
const LEFT_CX = 145
const RIGHT_CX = 425
const ARC_SAMPLES = 5
const PART_OPTIONS = [8, 16, 24]
const DURATION = 5.5

const r = ref(2)
const h = ref(5)
const parts = ref(16)
const progress = ref(0)
const playing = ref(false)
const { speed } = usePlaybackSpeed()
let raf = 0
let last = 0

const R = computed(() => r.value * K)
const H = computed(() => h.value * K)
const Sbase = computed(() => PI * r.value * r.value)
const volume = computed(() => Sbase.value * h.value)
const boxLength = computed(() => PI * r.value)

function fmt(n: number) {
  return String(Number(n.toFixed(2)))
}

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t))
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

const tRaw = computed(() => Math.max(0, Math.min(1, (progress.value - 0.08) / 0.78)))
const t = computed(() => ease(tRaw.value))
const showLabels = computed(() => t.value > 0.78)

const wedges = computed(() => {
  const p = t.value
  const Rv = R.value
  const Hv = H.value
  const P = parts.value
  const n = P / 2
  const delta = Math.PI / P
  const arcLen = (2 * Math.PI * Rv) / P
  const totalW = Math.PI * Rv
  const stageCx = LEFT_CX + (RIGHT_CX - LEFT_CX) * p

  function project(x: number, z: number, y: number) {
    return [stageCx + x, GROUND_Y - z * KZ - y] as const
  }

  type Wedge = {
    key: number
    tone: 'a' | 'b'
    sides: string
    top: string
    zAvg: number
  }
  const list: Wedge[] = []

  for (let i = 0; i < P; i++) {
    const theta = ((i + 0.5) * Math.PI * 2) / P
    const cell = Math.floor(i / 2)
    const isEven = i % 2 === 0

    const circlePts: Array<[number, number]> = [[0, 0]]
    const targetPts: Array<[number, number]> = []
    if (isEven) {
      targetPts.push([(cell + 1) * arcLen - totalW / 2, -Rv / 2])
    } else {
      targetPts.push([cell * arcLen - totalW / 2, Rv / 2])
    }
    for (let j = 0; j <= ARC_SAMPLES; j++) {
      const s = -1 + (2 * j) / ARC_SAMPLES
      const a = theta + s * delta
      circlePts.push([Rv * Math.cos(a), Rv * Math.sin(a)])
      const tx = cell * arcLen + ((s + 1) / 2) * arcLen - totalW / 2
      const tz = isEven ? Rv / 2 : -Rv / 2
      targetPts.push([tx, tz])
    }

    const base = circlePts.map((cp, idx) => {
      const tp = targetPts[idx]
      const x = cp[0] + (tp[0] - cp[0]) * p
      const z = cp[1] + (tp[1] - cp[1]) * p
      return { x, z }
    })
    const apex = base[0]
    const arc = base.slice(1)

    const pb = (pt: { x: number; z: number }, y: number) => project(pt.x, pt.z, y)
    const apexBottom = pb(apex, 0)
    const apexTop = pb(apex, Hv)
    const arcBottom = arc.map((pt) => pb(pt, 0))
    const arcTop = arc.map((pt) => pb(pt, Hv))

    const toStr = (pts: ReadonlyArray<readonly [number, number]>) =>
      pts.map((pt) => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ')
    const toPath = (pts: ReadonlyArray<readonly [number, number]>) =>
      pts.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' ') + ' Z'

    const wall = [...arcBottom, ...[...arcTop].reverse()]
    const side0 = [apexBottom, arcBottom[0], arcTop[0], apexTop]
    const side1 = [apexBottom, arcBottom[arc.length - 1], arcTop[arc.length - 1], apexTop]
    const sides = [toPath(wall), toPath(side0), toPath(side1)].join(' ')
    const top = toStr([apexTop, ...arcTop])

    const zAvg = base.reduce((sum, pt) => sum + pt.z, 0) / base.length
    list.push({
      key: i,
      tone: i % 2 === 0 ? 'a' : 'b',
      sides,
      top,
      zAvg
    })
  }
  return list.sort((a, b) => b.zAvg - a.zAvg)
})

const phaseText = computed(() => {
  const p = progress.value
  if (p <= 0) return '点击「播放」，把圆柱切开并拼成近似长方体'
  if (p < 0.14) return '① 把底面平均分成若干相等的扇形，沿高切开'
  if (p < 0.86) return '② 把切开的扇形柱交错拼起来'
  return '③ 拼成一个近似的长方体（形状变了，体积不变）'
})

const resultText = computed(() => {
  if (!showLabels.value) return ''
  return `拼成的近似长方体：长 ≈ πr = ${fmt(boxLength.value)} cm，宽 = r = ${fmt(r.value)} cm，高 = h = ${fmt(h.value)} cm`
})

const formulaText = computed(() => {
  return `V = 长 × 宽 × 高 ≈ πr × r × h = πr²h = Sh = ${fmt(volume.value)}（cm³）`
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

function setParts(n: number) {
  parts.value = n
  reset()
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player cylinder-volume">
    <div class="head">
      <span class="title">圆柱的体积 · 割补法推导</span>
      <span class="sub">把圆柱切开，拼成一个近似的长方体：底面积不变、高不变、体积不变</span>
    </div>

    <div class="picks">
      <span class="mode-label">底面平均分成：</span>
      <button
        v-for="n in PART_OPTIONS"
        :key="n"
        type="button"
        :class="{ on: parts === n }"
        @click="setParts(n)"
      >
        {{ n }} 份
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 660 380" role="img" aria-label="圆柱体积割补法推导动画">
        <text x="16" y="26" class="cyv-text cyv-muted" font-size="12.5">{{ phaseText }}</text>
        <text v-if="resultText" x="16" y="48" class="cyv-text cyv-accent" font-size="12.5">{{ resultText }}</text>

        <g v-for="w in wedges" :key="w.key">
          <path :d="w.sides" class="cyv-side" :class="`cyv-side-${w.tone}`" />
          <polygon :points="w.top" class="cyv-top" :class="`cyv-top-${w.tone}`" />
        </g>

        <template v-if="showLabels">
          <line
            :x1="RIGHT_CX - (Math.PI * R) / 2"
            :y1="GROUND_Y + (R * KZ) / 2 + 16"
            :x2="RIGHT_CX + (Math.PI * R) / 2"
            :y2="GROUND_Y + (R * KZ) / 2 + 16"
            class="cyv-dim"
            stroke-width="1.5"
          />
          <line
            :x1="RIGHT_CX - (Math.PI * R) / 2"
            :y1="GROUND_Y + (R * KZ) / 2 + 10"
            :x2="RIGHT_CX - (Math.PI * R) / 2"
            :y2="GROUND_Y + (R * KZ) / 2 + 22"
            class="cyv-dim"
            stroke-width="1.5"
          />
          <line
            :x1="RIGHT_CX + (Math.PI * R) / 2"
            :y1="GROUND_Y + (R * KZ) / 2 + 10"
            :x2="RIGHT_CX + (Math.PI * R) / 2"
            :y2="GROUND_Y + (R * KZ) / 2 + 22"
            class="cyv-dim"
            stroke-width="1.5"
          />
          <text
            :x="RIGHT_CX"
            :y="GROUND_Y + (R * KZ) / 2 + 34"
            text-anchor="middle"
            class="cyv-text cyv-accent"
            font-size="12.5"
          >
            长 ≈ πr = {{ fmt(boxLength) }} cm
          </text>
          <text
            :x="RIGHT_CX - (Math.PI * R) / 2 - 10"
            :y="GROUND_Y - H / 2"
            text-anchor="middle"
            :transform="`rotate(-90 ${RIGHT_CX - (Math.PI * R) / 2 - 10} ${GROUND_Y - H / 2})`"
            class="cyv-text cyv-accent"
            font-size="12.5"
          >
            高 = {{ fmt(h) }} cm
          </text>
        </template>
      </svg>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <button type="button" @click="showAll">⏭ 一键拼好</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>

    <div class="readout">
      <span>r = {{ fmt(r) }} cm</span>
      <span>h = {{ fmt(h) }} cm</span>
      <span>底面积 S = πr² = {{ fmt(Sbase) }} cm²</span>
      <span>体积 V = Sh = {{ fmt(volume) }} cm³</span>
      <span>长方体：长 ≈ {{ fmt(boxLength) }} cm，宽 = {{ fmt(r) }} cm，高 = {{ fmt(h) }} cm</span>
    </div>

    <div class="sliders">
      <label>
        <span>底面半径 r = {{ fmt(r) }} cm</span>
        <input v-model.number="r" type="range" min="1" max="2.5" step="0.5" aria-label="底面半径" @input="reset" />
      </label>
      <label>
        <span>圆柱的高 h = {{ fmt(h) }} cm</span>
        <input v-model.number="h" type="range" min="2" max="6.5" step="0.5" aria-label="圆柱的高" @input="reset" />
      </label>
    </div>

    <div class="formula">{{ formulaText }}</div>

    <p class="note">
      把圆柱的底面平均分成偶数份，沿着高切开，再交错拼起来，就得到一个近似的长方体。它的底面积等于圆柱的底面积 S，高等于圆柱的高 h，所以 V＝Sh＝πr²h。切拼前后形状变了，但底面积、高和体积都不变；表面积比原来增加了左右两个长方形面，每个面积是 r×h，共增加 2rh。分的份数越多，拼成的立体图形越接近长方体。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.mode-label { font-size: 12px; color: #94a3b8; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 8px; }
.stage svg { display: block; width: 100%; height: auto; background: #0b1220; }
.cyv-text { fill: #cbd5e1; }
.cyv-muted { fill: #94a3b8; }
.cyv-accent { fill: #fbbf24; }
.cyv-dim { stroke: #94a3b8; }
.cyv-top { stroke: rgba(15, 23, 42, 0.35); stroke-width: 0.7; }
.cyv-side { stroke: rgba(15, 23, 42, 0.35); stroke-width: 0.7; }
.cyv-top-a { fill: #93c5fd; }
.cyv-side-a { fill: #3b82f6; }
.cyv-top-b { fill: #fcd34d; }
.cyv-side-b { fill: #f59e0b; }
.progress { height: 6px; border-radius: 999px; background: #0f172a; border: 1px solid #334155; margin-top: 6px; overflow: hidden; }
.progress i { display: block; height: 100%; background: #3b82f6; transition: width 0.08s linear; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 150px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 13.5px; color: #fbbf24; line-height: 1.65; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
