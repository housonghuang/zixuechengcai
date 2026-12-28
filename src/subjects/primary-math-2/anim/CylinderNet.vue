<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'height' | 'slant' | 'irregular'

const TABS: { key: Tab; label: string }[] = [
  { key: 'height', label: '沿高剪开' },
  { key: 'slant', label: '斜着剪开' },
  { key: 'irregular', label: '不规则剪开' }
]

const PI = 3.14
/** 每 1 cm 对应 22 px，长与高使用同一比例，正方形画出来就是正方形 */
const K = 22
const CX = 92
const TOP_Y = 76
const RATIO_Y = 0.3
const STRIPS = 60
const SAMPLES = 40
const DURATION = 5

const tab = ref<Tab>('height')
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
const shiftPx = computed(() => Math.min(H.value * 0.45, R.value * 1.15))
const waveAmp = computed(() => Math.min(24, R.value * 0.6))
const isSquare = computed(() => Math.abs(C.value - h.value) < 0.02)

function fmt(n: number) {
  return String(Number(n.toFixed(2)))
}

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t))
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

function waveAt(v: number) {
  const a = waveAmp.value
  const b1 = (1 - Math.cos(2 * Math.PI * v)) / 2
  const b2 = (1 - Math.cos(4 * Math.PI * v)) / 2
  return a * (b1 + 0.45 * b2)
}

const unrollRaw = computed(() =>
  tab.value === 'irregular' ? Math.min(1, progress.value / 0.55) : Math.max(0, Math.min(1, progress.value))
)
const unrollT = computed(() => ease(unrollRaw.value))
const slideRaw = computed(() =>
  tab.value === 'irregular' ? Math.max(0, Math.min(1, (progress.value - 0.55) / 0.45)) : 0
)
const slideT = computed(() => ease(slideRaw.value))
const showPieces = computed(() => tab.value === 'irregular' && progress.value >= 0.55)

function endOffset(v: number) {
  if (tab.value === 'slant') return shiftPx.value * v
  if (tab.value === 'irregular') return waveAt(v)
  return 0
}

function surfacePoint(u: number, v: number, t: number) {
  const f = endOffset(v)
  const alpha = u + f / R.value
  const xc = CX + R.value * Math.sin(alpha)
  const yc = TOP_Y + R.value * RATIO_Y * Math.cos(alpha) + H.value * (1 - v)
  const arc = LP.value / (Math.PI * 2)
  const xf = x0.value + arc * u + f
  const yf = TOP_Y + H.value * (1 - v)
  return [xc + (xf - xc) * t, yc + (yf - yc) * t] as const
}

const strips = computed(() => {
  if (showPieces.value) return [] as { d: string; fill: string }[]
  const t = unrollT.value
  const list: { d: string; fill: string }[] = []
  for (let i = 0; i < STRIPS; i++) {
    const u0 = (i / STRIPS) * Math.PI * 2
    const u1 = ((i + 1) / STRIPS) * Math.PI * 2
    const p0 = surfacePoint(u0, 0, t)
    const p1 = surfacePoint(u1, 0, t)
    const p2 = surfacePoint(u1, 1, t)
    const p3 = surfacePoint(u0, 1, t)
    const pts = [p0, p1, p2, p3].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')
    const front = 0.5 + 0.5 * Math.cos((u0 + u1) / 2)
    const fEff = front * (1 - t) + 0.65 * t
    list.push({
      d: `M ${pts} Z`,
      fill: `rgba(96, 165, 250, ${(0.16 + 0.34 * fEff).toFixed(3)})`
    })
  }
  return list
})

const cutPath = computed(() => {
  if (showPieces.value) return ''
  const t = unrollT.value
  if (t > 0.97) return ''
  const pts: string[] = []
  for (let i = 0; i <= SAMPLES; i++) {
    const p = surfacePoint(0, i / SAMPLES, t)
    pts.push(`${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
})

const flatOutline = computed(() => {
  if (tab.value === 'irregular') return ''
  if (tab.value === 'height') {
    return `M ${x0.value} ${TOP_Y} L ${x0.value + LP.value} ${TOP_Y} L ${x0.value + LP.value} ${bottomY.value} L ${x0.value} ${bottomY.value} Z`
  }
  const s = shiftPx.value
  return `M ${x0.value} ${bottomY.value} L ${x0.value + LP.value} ${bottomY.value} L ${x0.value + LP.value + s} ${TOP_Y} L ${x0.value + s} ${TOP_Y} Z`
})
const outlineOpacity = computed(() => Math.max(0, Math.min(1, (unrollT.value - 0.5) / 0.35)))

const irregularRemainPath = computed(() => {
  if (!showPieces.value) return ''
  const pts: string[] = []
  for (let i = 0; i <= SAMPLES; i++) {
    const v = i / SAMPLES
    const x = x0.value + waveAt(v)
    const y = TOP_Y + H.value * (1 - v)
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  const right = x0.value + LP.value
  pts.push(`L ${right.toFixed(1)} ${TOP_Y}`)
  pts.push(`L ${right.toFixed(1)} ${bottomY.value.toFixed(1)}`)
  pts.push('Z')
  return pts.join(' ')
})

const irregularMovePath = computed(() => {
  if (!showPieces.value) return ''
  const dx = -slideT.value * LP.value
  const right = x0.value + LP.value
  const pts: string[] = [`M ${(right + dx).toFixed(1)} ${TOP_Y}`]
  for (let i = SAMPLES; i >= 0; i--) {
    const v = i / SAMPLES
    const x = right + waveAt(v) + dx
    const y = TOP_Y + H.value * (1 - v)
    pts.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  pts.push('Z')
  return pts.join(' ')
})

const showLabels = computed(() => {
  if (tab.value === 'irregular') return slideT.value > 0.82
  return unrollT.value > 0.72
})

const phaseText = computed(() => {
  const p = progress.value
  if (tab.value === 'height') {
    if (p <= 0) return '点击「播放」，沿高剪开圆柱侧面并展开'
    if (p < 0.18) return '① 沿着圆柱的一条高剪开侧面'
    if (p < 0.96) return '② 慢慢展开侧面'
    return '③ 沿高展开得到一个长方形'
  }
  if (tab.value === 'slant') {
    if (p <= 0) return '点击「播放」，沿斜线剪开圆柱侧面并展开'
    if (p < 0.18) return '① 沿着斜线剪开侧面'
    if (p < 0.96) return '② 慢慢展开侧面'
    return '③ 斜着剪开展开得到一个平行四边形'
  }
  if (p <= 0) return '点击「播放」，沿不规则线剪开圆柱侧面并展开'
  if (p < 0.14) return '① 沿着不规则线剪开侧面'
  if (p < 0.54) return '② 慢慢展开，得到一个不规则图形'
  if (p < 0.96) return '③ 剪下凸出部分，平移拼接'
  return '④ 拼成了一个长方形'
})

const resultText = computed(() => {
  if (tab.value === 'height') {
    if (unrollT.value < 0.72) return ''
    return isSquare.value ? '展开图：正方形（底面周长 = 高）' : '展开图：长方形'
  }
  if (tab.value === 'slant') return unrollT.value < 0.72 ? '' : '展开图：平行四边形'
  if (progress.value < 0.55) return ''
  if (slideT.value > 0.82) return '拼成长方形：长 = 底面周长，宽 = 高'
  if (slideT.value < 0.05) return '展开图：不规则图形'
  return '剪下 → 平移拼接'
})

const shapeLabel = computed(() => {
  if (tab.value === 'height') return isSquare.value ? '正方形' : '长方形'
  if (tab.value === 'slant') return '平行四边形'
  return slideT.value > 0.82 ? '不规则图形（拼接后是长方形）' : '不规则图形'
})

const formulaText = computed(() => {
  if (tab.value === 'height') {
    if (isSquare.value) return `底面周长 = 高 = ${fmt(h.value)} cm，沿高展开是正方形`
    return `长方形的长 = 底面周长 = 2πr = ${fmt(C.value)} cm，宽 = 高 = ${fmt(h.value)} cm`
  }
  if (tab.value === 'slant') {
    return `斜着剪开：展开图是平行四边形，底 = 底面周长 = ${fmt(C.value)} cm，高 = 圆柱的高 = ${fmt(h.value)} cm`
  }
  return '沿不规则线剪开：展开图不规则；剪下凸出部分平移拼接，可以拼成长方形（长 = 底面周长，宽 = 高）'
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

function setTab(key: Tab) {
  if (tab.value === key) return
  tab.value = key
  reset()
}

function makeSquare() {
  r.value = 1
  h.value = 6.28
  stop()
  progress.value = 1
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="player cylinder-net">
    <div class="head">
      <span class="title">圆柱侧面展开图</span>
      <span class="sub">沿高剪开、斜着剪开、沿不规则线剪开，看看侧面展开后是什么图形</span>
    </div>

    <div class="tabs">
      <button
        v-for="t in TABS"
        :key="t.key"
        type="button"
        :class="{ on: tab === t.key }"
        @click="setTab(t.key)"
      >
        {{ t.label }}
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 640 300" role="img" aria-label="圆柱侧面展开图动画">
        <text x="16" y="24" class="cn-text cn-muted" font-size="12.5">{{ phaseText }}</text>
        <text v-if="resultText" x="16" y="45" class="cn-text cn-accent" font-size="13">{{ resultText }}</text>

        <ellipse
          :cx="CX"
          :cy="bottomY"
          :rx="R"
          :ry="R * RATIO_Y"
          class="cn-bottom"
          :opacity="1 - unrollT * 0.4"
        />

        <template v-if="!showPieces">
          <path
            v-for="(s, i) in strips"
            :key="i"
            :d="s.d"
            :fill="s.fill"
            :stroke="s.fill"
            stroke-width="0.8"
          />
        </template>
        <template v-else>
          <path :d="irregularRemainPath" class="cn-piece" />
          <path :d="irregularMovePath" class="cn-piece cn-piece-moving" />
          <path
            v-if="slideT > 0.82"
            :d="`M ${x0} ${TOP_Y} L ${x0 + LP} ${TOP_Y} L ${x0 + LP} ${bottomY} L ${x0} ${bottomY} Z`"
            fill="none"
            class="cn-outline"
            stroke-width="2"
            :opacity="Math.min(1, (slideT - 0.82) / 0.18)"
          />
        </template>

        <ellipse
          :cx="CX"
          :cy="TOP_Y"
          :rx="R"
          :ry="R * RATIO_Y"
          class="cn-top"
          :opacity="1 - unrollT * 0.4"
        />

        <path
          v-if="cutPath"
          :d="cutPath"
          fill="none"
          class="cn-cut"
          stroke-width="2.5"
          stroke-dasharray="6 4"
          :opacity="1 - unrollT * 0.8"
        />
        <path
          v-if="flatOutline && outlineOpacity > 0"
          :d="flatOutline"
          fill="none"
          class="cn-outline"
          stroke-width="2"
          :opacity="outlineOpacity"
        />

        <template v-if="showLabels && tab === 'height'">
          <line :x1="x0" :y1="bottomY + 14" :x2="x0 + LP" :y2="bottomY + 14" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0" :y1="bottomY + 8" :x2="x0" :y2="bottomY + 20" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP" :y1="bottomY + 8" :x2="x0 + LP" :y2="bottomY + 20" class="cn-dim" stroke-width="1.5" />
          <text :x="x0 + LP / 2" :y="bottomY + 32" text-anchor="middle" class="cn-text cn-accent" font-size="12.5">
            长 = 底面周长 = {{ fmt(C) }} cm
          </text>

          <line :x1="x0 + LP + 14" :y1="TOP_Y" :x2="x0 + LP + 14" :y2="bottomY" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP + 8" :y1="TOP_Y" :x2="x0 + LP + 20" :y2="TOP_Y" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP + 8" :y1="bottomY" :x2="x0 + LP + 20" :y2="bottomY" class="cn-dim" stroke-width="1.5" />
          <text
            :x="x0 + LP + 30"
            :y="(TOP_Y + bottomY) / 2"
            :transform="`rotate(-90 ${x0 + LP + 30} ${(TOP_Y + bottomY) / 2})`"
            text-anchor="middle"
            class="cn-text cn-accent"
            font-size="12.5"
          >
            宽 = 高 = {{ fmt(h) }} cm
          </text>
        </template>

        <template v-if="showLabels && tab === 'slant'">
          <line :x1="x0" :y1="bottomY + 14" :x2="x0 + LP" :y2="bottomY + 14" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0" :y1="bottomY + 8" :x2="x0" :y2="bottomY + 20" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP" :y1="bottomY + 8" :x2="x0 + LP" :y2="bottomY + 20" class="cn-dim" stroke-width="1.5" />
          <text :x="x0 + LP / 2" :y="bottomY + 32" text-anchor="middle" class="cn-text cn-accent" font-size="12.5">
            底 = 底面周长 = {{ fmt(C) }} cm
          </text>

          <line
            :x1="x0 + (LP + shiftPx) / 2"
            :y1="TOP_Y"
            :x2="x0 + (LP + shiftPx) / 2"
            :y2="bottomY"
            class="cn-dash"
            stroke-width="1.5"
            stroke-dasharray="5 4"
          />
          <text
            :x="x0 + (LP + shiftPx) / 2 + 14"
            :y="(TOP_Y + bottomY) / 2"
            :transform="`rotate(-90 ${x0 + (LP + shiftPx) / 2 + 14} ${(TOP_Y + bottomY) / 2})`"
            text-anchor="middle"
            class="cn-text cn-accent"
            font-size="12.5"
          >
            高 = {{ fmt(h) }} cm
          </text>
        </template>

        <template v-if="showLabels && tab === 'irregular'">
          <line :x1="x0" :y1="bottomY + 14" :x2="x0 + LP" :y2="bottomY + 14" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0" :y1="bottomY + 8" :x2="x0" :y2="bottomY + 20" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP" :y1="bottomY + 8" :x2="x0 + LP" :y2="bottomY + 20" class="cn-dim" stroke-width="1.5" />
          <text :x="x0 + LP / 2" :y="bottomY + 32" text-anchor="middle" class="cn-text cn-accent" font-size="12.5">
            长 = 底面周长 = {{ fmt(C) }} cm
          </text>

          <line :x1="x0 + LP + 14" :y1="TOP_Y" :x2="x0 + LP + 14" :y2="bottomY" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP + 8" :y1="TOP_Y" :x2="x0 + LP + 20" :y2="TOP_Y" class="cn-dim" stroke-width="1.5" />
          <line :x1="x0 + LP + 8" :y1="bottomY" :x2="x0 + LP + 20" :y2="bottomY" class="cn-dim" stroke-width="1.5" />
          <text
            :x="x0 + LP + 30"
            :y="(TOP_Y + bottomY) / 2"
            :transform="`rotate(-90 ${x0 + LP + 30} ${(TOP_Y + bottomY) / 2})`"
            text-anchor="middle"
            class="cn-text cn-accent"
            font-size="12.5"
          >
            宽 = 高 = {{ fmt(h) }} cm
          </text>
        </template>
      </svg>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <button type="button" @click="showAll">⏭ 一键展开</button>
      <PlaybackSpeedControl v-model="speed" />
      <button v-if="tab === 'height'" type="button" class="square-btn" @click="makeSquare">
        试一试：底面周长 = 高
      </button>
    </div>
    <div class="progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }" /></div>

    <div class="readout">
      <span>底面半径 r = {{ fmt(r) }} cm</span>
      <span>底面周长 C = 2πr = {{ fmt(C) }} cm</span>
      <span>高 h = {{ fmt(h) }} cm</span>
      <span>展开图：{{ shapeLabel }}</span>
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
      无论怎样剪开，侧面积都不变：S侧 = 底面周长 × 高 = Ch。沿高剪开一定得到长方形，当底面周长与高相等时，展开图是正方形；把展开图重新围回去，长方形的长正好与圆柱底面周长相等，宽正好等于圆柱的高。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 8px; }
.stage svg { display: block; width: 100%; height: auto; background: #0b1220; }
.cn-text { fill: #cbd5e1; }
.cn-muted { fill: #94a3b8; }
.cn-accent { fill: #fbbf24; }
.cn-top { fill: #1e3a8a; stroke: #60a5fa; stroke-width: 2; }
.cn-bottom { fill: none; stroke: #60a5fa; stroke-width: 2; }
.cn-cut { stroke: #f87171; }
.cn-outline { stroke: #93c5fd; }
.cn-dim { stroke: #94a3b8; }
.cn-dash { stroke: #fbbf24; }
.cn-piece { fill: rgba(96, 165, 250, 0.42); stroke: #60a5fa; stroke-width: 1.5; }
.cn-piece-moving { fill: rgba(251, 191, 36, 0.5); stroke: #fbbf24; stroke-width: 2; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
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
