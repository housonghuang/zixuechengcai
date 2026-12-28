<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'closed' | 'open' | 'tube'

const MODES: { key: Mode; label: string }[] = [
  { key: 'closed', label: '有盖（2 个底面）' },
  { key: 'open', label: '无盖（1 个底面）' },
  { key: 'tube', label: '通风管（只算侧面）' }
]

const PI = 3.14
const K = 22
const CX = 110
const TOP_Y = 188
const RATIO_Y = 0.3
const STRIPS = 56
const DURATION = 5

const mode = ref<Mode>('closed')
const r = ref(2)
const h = ref(5)
const progress = ref(0)
const playing = ref(false)
const { speed } = usePlaybackSpeed()
let raf = 0
let last = 0

const C = computed(() => 2 * PI * r.value)
const R = computed(() => r.value * K)
const H = computed(() => h.value * K)
const LP = computed(() => C.value * K)
const x0 = computed(() => CX + R.value)
const bottomY = computed(() => TOP_Y + H.value)
const midX = computed(() => x0.value + LP.value / 2)
const Sside = computed(() => C.value * h.value)
const Sbase = computed(() => PI * r.value * r.value)
const totalArea = computed(() => {
  if (mode.value === 'closed') return Sside.value + 2 * Sbase.value
  if (mode.value === 'open') return Sside.value + Sbase.value
  return Sside.value
})

function fmt(n: number) {
  return String(Number(n.toFixed(2)))
}

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t))
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

const unrollRaw = computed(() => Math.max(0, Math.min(1, (progress.value - 0.06) / 0.8)))
const t = computed(() => ease(unrollRaw.value))
const showLabels = computed(() => t.value > 0.72)

function surfacePoint(u: number, v: number, p: number) {
  const alpha = u
  const xc = CX + R.value * Math.sin(alpha)
  const yc = TOP_Y + R.value * RATIO_Y * Math.cos(alpha) + H.value * (1 - v)
  const arc = LP.value / (Math.PI * 2)
  const xf = x0.value + arc * u
  const yf = TOP_Y + H.value * (1 - v)
  return [xc + (xf - xc) * p, yc + (yf - yc) * p] as const
}

const strips = computed(() => {
  const p = t.value
  const list: { d: string; fill: string }[] = []
  for (let i = 0; i < STRIPS; i++) {
    const u0 = (i / STRIPS) * Math.PI * 2
    const u1 = ((i + 1) / STRIPS) * Math.PI * 2
    const p0 = surfacePoint(u0, 0, p)
    const p1 = surfacePoint(u1, 0, p)
    const p2 = surfacePoint(u1, 1, p)
    const p3 = surfacePoint(u0, 1, p)
    const pts = [p0, p1, p2, p3].map((pt) => `${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' L ')
    const front = 0.5 + 0.5 * Math.cos((u0 + u1) / 2)
    const fEff = front * (1 - p) + 0.65 * p
    list.push({
      d: `M ${pts} Z`,
      fill: `rgba(96, 165, 250, ${(0.16 + 0.34 * fEff).toFixed(3)})`
    })
  }
  return list
})

const cutPath = computed(() => {
  if (t.value > 0.97) return ''
  const pts: string[] = []
  for (let i = 0; i <= 32; i++) {
    const p = surfacePoint(0, i / 32, t.value)
    pts.push(`${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
})

const topBase = computed(() => {
  const p = t.value
  const cy = TOP_Y + ((TOP_Y - 18 - R.value) - TOP_Y) * p
  return { cx: CX + (midX.value - CX) * p, cy, ry: R.value * RATIO_Y + (R.value - R.value * RATIO_Y) * p }
})

const bottomBase = computed(() => {
  const p = t.value
  const targetCy = bottomY.value + 18 + R.value
  return { cx: CX + (midX.value - CX) * p, cy: bottomY.value + (targetCy - bottomY.value) * p, ry: R.value * RATIO_Y + (R.value - R.value * RATIO_Y) * p }
})

const topIncluded = computed(() => mode.value === 'closed')
const bottomIncluded = computed(() => mode.value !== 'tube')

const phaseText = computed(() => {
  const p = progress.value
  if (p <= 0) return '点击「播放」，把圆柱沿高展开成平面图形'
  if (p < 0.2) return '① 沿着圆柱的一条高剪开侧面'
  if (p < 0.86) return '② 展开侧面，把两个底面移出来'
  return '③ 得到展开图：长方形（侧面）+ 两个圆（底面）'
})

const resultText = computed(() => {
  if (!showLabels.value) return ''
  if (mode.value === 'closed') return '展开图：1 个长方形（侧面）+ 2 个圆（底面）'
  if (mode.value === 'open') return '无盖水桶：1 个长方形（侧面）+ 1 个圆（底面）'
  return '通风管：只有 1 个长方形（侧面），没有底面'
})

const formulaText = computed(() => {
  if (mode.value === 'closed') {
    return `S表 = S侧 + 2S底 = 2πrh + 2πr² = ${fmt(Sside.value)} + 2×${fmt(Sbase.value)} = ${fmt(totalArea.value)}（cm²）`
  }
  if (mode.value === 'open') {
    return `S表 = S侧 + S底 = 2πrh + πr² = ${fmt(Sside.value)} + ${fmt(Sbase.value)} = ${fmt(totalArea.value)}（cm²）`
  }
  return `S侧 = Ch = 2πrh = ${fmt(C.value)} × ${fmt(h.value)} = ${fmt(totalArea.value)}（cm²）`
})

const strategyText = computed(() => {
  if (mode.value === 'closed') return 'S表 = S侧 + 2S底'
  if (mode.value === 'open') return 'S表 = S侧 + S底'
  return '只要算侧面：S侧 = Ch'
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

function setMode(next: Mode) {
  mode.value = next
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player cylinder-surface">
    <div class="head">
      <span class="title">圆柱的表面积 · 展开推导</span>
      <span class="sub">沿高展开侧面，侧面是长方形，上下两个底面是两个完全相同的圆</span>
    </div>

    <div class="picks mode-picks">
      <span class="mode-label">情境：</span>
      <button
        v-for="m in MODES"
        :key="m.key"
        type="button"
        :class="{ on: mode === m.key }"
        @click="setMode(m.key)"
      >
        {{ m.label }}
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 660 480" role="img" aria-label="圆柱表面积展开推导动画">
        <text x="16" y="26" class="cys-text cys-muted" font-size="12.5">{{ phaseText }}</text>
        <text v-if="resultText" x="16" y="48" class="cys-text cys-accent" font-size="13">{{ resultText }}</text>

        <ellipse
          :cx="bottomBase.cx"
          :cy="bottomBase.cy"
          :rx="R"
          :ry="bottomBase.ry"
          class="cys-base cys-base-bottom"
          :class="{ 'cys-base-off': !bottomIncluded }"
        />

        <path
          v-for="(s, i) in strips"
          :key="i"
          :d="s.d"
          :fill="s.fill"
          :stroke="s.fill"
          stroke-width="0.8"
        />

        <ellipse
          :cx="topBase.cx"
          :cy="topBase.cy"
          :rx="R"
          :ry="topBase.ry"
          class="cys-base cys-base-top"
          :class="{ 'cys-base-off': !topIncluded }"
        />

        <text
          v-if="showLabels"
          :x="topBase.cx"
          :y="topBase.cy + 4"
          text-anchor="middle"
          class="cys-text cys-base-label"
          :opacity="topIncluded ? 1 : 0.4"
          font-size="11"
        >
          底面
        </text>
        <text
          v-if="showLabels"
          :x="bottomBase.cx"
          :y="bottomBase.cy + 4"
          text-anchor="middle"
          class="cys-text cys-base-label"
          :opacity="bottomIncluded ? 1 : 0.4"
          font-size="11"
        >
          底面
        </text>

        <path
          v-if="cutPath"
          :d="cutPath"
          fill="none"
          class="cys-cut"
          stroke-width="2.5"
          stroke-dasharray="6 4"
          :opacity="1 - t * 0.8"
        />

        <rect
          v-if="showLabels"
          :x="x0"
          :y="TOP_Y"
          :width="LP"
          :height="H"
          fill="none"
          class="cys-outline"
          stroke-width="2"
          :opacity="Math.min(1, (t - 0.72) / 0.2)"
        />

        <template v-if="showLabels">
          <text :x="midX" :y="TOP_Y + H / 2 + 4" text-anchor="middle" class="cys-text cys-rect-label" font-size="13">
            侧面（长方形）
          </text>
          <text :x="midX" :y="TOP_Y + H / 2 + 22" text-anchor="middle" class="cys-text cys-rect-label" font-size="11.5">
            长 = 底面周长 = {{ fmt(C) }} cm，宽 = 高 = {{ fmt(h) }} cm
          </text>

          <line :x1="x0 + LP + 10" :y1="TOP_Y" :x2="x0 + LP + 10" :y2="bottomY" class="cys-dim" stroke-width="1.5" />
          <line :x1="x0 + LP + 4" :y1="TOP_Y" :x2="x0 + LP + 16" :y2="TOP_Y" class="cys-dim" stroke-width="1.5" />
          <line :x1="x0 + LP + 4" :y1="bottomY" :x2="x0 + LP + 16" :y2="bottomY" class="cys-dim" stroke-width="1.5" />
          <text
            :x="x0 + LP + 26"
            :y="(TOP_Y + bottomY) / 2"
            :transform="`rotate(-90 ${x0 + LP + 26} ${(TOP_Y + bottomY) / 2})`"
            text-anchor="middle"
            class="cys-text cys-accent"
            font-size="12.5"
          >
            高 h = {{ fmt(h) }} cm
          </text>
        </template>
      </svg>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <button type="button" @click="showAll">⏭ 一键展开</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>

    <div class="readout">
      <span>r = {{ fmt(r) }} cm</span>
      <span>底面周长 C = 2πr = {{ fmt(C) }} cm</span>
      <span>高 h = {{ fmt(h) }} cm</span>
      <span>S侧 = Ch = {{ fmt(Sside) }} cm²</span>
      <span>S底 = πr² = {{ fmt(Sbase) }} cm²</span>
      <span>结果：{{ fmt(totalArea) }} cm²</span>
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

    <div class="formula">{{ strategyText }}；{{ formulaText }}</div>

    <p class="note">
      把圆柱的侧面沿高展开，得到一个长方形：长方形的长等于圆柱底面周长 C＝2πr，宽等于圆柱的高 h，所以 S侧＝Ch＝2πrh；一个底面圆的面积 S底＝πr²。求表面积时先判断需要几个底面：有盖加 2 个底，无盖加 1 个底，通风管、烟囱等只算侧面。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.mode-picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.mode-label { font-size: 12px; color: #94a3b8; }
.mode-picks button, .picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.mode-picks button.on, .picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 8px; }
.stage svg { display: block; width: 100%; height: auto; background: #0b1220; }
.cys-text { fill: #cbd5e1; }
.cys-muted { fill: #94a3b8; }
.cys-accent { fill: #fbbf24; }
.cys-cut { stroke: #f87171; }
.cys-outline { stroke: #93c5fd; }
.cys-dim { stroke: #94a3b8; }
.cys-base { fill: rgba(245, 158, 11, 0.28); stroke: #fbbf24; stroke-width: 2; }
.cys-base-top { fill: rgba(245, 158, 11, 0.42); }
.cys-base-off { fill: rgba(148, 163, 184, 0.12); stroke: #94a3b8; stroke-dasharray: 5 4; }
.cys-base-label { fill: #fde68a; }
.cys-rect-label { fill: #e2e8f0; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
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
