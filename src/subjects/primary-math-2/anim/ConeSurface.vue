<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const PI = 3.14
const K = 18
const CX = 125
const BASE_Y = 240
const RATIO_Y = 0.3
const SAX = 445
const SAY = 92
const CIRCLE_Y = 332
const STRIPS = 64
const DURATION = 5

const r = ref(3)
const h = ref(4)
const progress = ref(0)
const playing = ref(false)
const { speed } = usePlaybackSpeed()
let raf = 0
let last = 0

const R = computed(() => r.value * K)
const H = computed(() => h.value * K)
const L = computed(() => Math.sqrt(R.value * R.value + H.value * H.value))
const slant = computed(() => Math.sqrt(r.value * r.value + h.value * h.value))
const apexY = computed(() => BASE_Y - H.value)
const Cbase = computed(() => 2 * PI * r.value)
const Sbase = computed(() => PI * r.value * r.value)
const Sside = computed(() => PI * r.value * slant.value)
const Stotal = computed(() => Sbase.value + Sside.value)

function fmt(n: number) {
  return String(Number(n.toFixed(2)))
}

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t))
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

const unrollRaw = computed(() => Math.max(0, Math.min(1, (progress.value - 0.06) / 0.8)))
const t = computed(() => ease(unrollRaw.value))
const showLabels = computed(() => t.value > 0.74)

function point(theta: number, s: number, p: number) {
  const bx = CX + R.value * Math.sin(theta)
  const by = BASE_Y + R.value * RATIO_Y * Math.cos(theta)
  const xc = CX + s * (bx - CX)
  const yc = apexY.value + s * (by - apexY.value)
  const phi = (2 * Math.PI * R.value) / L.value
  const beta = Math.PI / 2 - phi / 2 + (theta / (Math.PI * 2)) * phi
  const xf = SAX + s * L.value * Math.cos(beta)
  const yf = SAY + s * L.value * Math.sin(beta)
  return [xc + (xf - xc) * p, yc + (yf - yc) * p] as const
}

const strips = computed(() => {
  const p = t.value
  const list: { d: string; fill: string }[] = []
  for (let i = 0; i < STRIPS; i++) {
    const a0 = (i / STRIPS) * Math.PI * 2
    const a1 = ((i + 1) / STRIPS) * Math.PI * 2
    const p0 = point(a0, 0, p)
    const p1 = point(a1, 0, p)
    const p2 = point(a1, 1, p)
    const p3 = point(a0, 1, p)
    const pts = [p0, p1, p2, p3].map((pt) => `${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' L ')
    const front = 0.5 + 0.5 * Math.cos((a0 + a1) / 2)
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
    const pt = point(0, i / 32, t.value)
    pts.push(`${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
})

const arcPath = computed(() => {
  if (t.value < 0.9) return ''
  const pts: string[] = []
  for (let i = 0; i <= 64; i++) {
    const theta = (i / 64) * Math.PI * 2
    const pt = point(theta, 1, 1)
    pts.push(`${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
})

const baseCircle = computed(() => {
  const p = t.value
  return {
    cx: CX + (SAX - CX) * p,
    cy: BASE_Y + (CIRCLE_Y - BASE_Y) * p,
    ry: R.value * RATIO_Y + (R.value - R.value * RATIO_Y) * p
  }
})

const phaseText = computed(() => {
  const p = progress.value
  if (p <= 0) return '点击「播放」，从顶点沿母线剪开圆锥侧面并展开'
  if (p < 0.18) return '① 从顶点沿一条母线剪开侧面'
  if (p < 0.86) return '② 展开侧面得到扇形，底面圆移出来'
  return '③ 展开图：扇形（侧面）+ 圆（底面）'
})

const resultText = computed(() => {
  if (!showLabels.value) return ''
  return '展开图：1 个扇形（侧面）+ 1 个圆（底面）'
})

const formulaText = computed(() => {
  return `S侧 = πrl = ${fmt(Sside.value)} cm²，S底 = πr² = ${fmt(Sbase.value)} cm²，S表 = πrl + πr² = ${fmt(Stotal.value)} cm²`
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
  <div class="player cone-surface">
    <div class="head">
      <span class="title">圆锥的表面积 · 展开推导</span>
      <span class="sub">侧面展开是扇形（不是三角形），加上一个圆形底面就是圆锥的表面积</span>
    </div>

    <div class="stage">
      <svg viewBox="0 0 680 420" role="img" aria-label="圆锥表面积展开推导动画">
        <text x="16" y="26" class="cns-text cns-muted" font-size="12.5">{{ phaseText }}</text>
        <text v-if="resultText" x="16" y="48" class="cns-text cns-accent" font-size="13">{{ resultText }}</text>

        <ellipse
          :cx="baseCircle.cx"
          :cy="baseCircle.cy"
          :rx="R"
          :ry="baseCircle.ry"
          class="cns-base"
        />

        <path
          v-for="(s, i) in strips"
          :key="i"
          :d="s.d"
          :fill="s.fill"
          :stroke="s.fill"
          stroke-width="0.8"
        />

        <path
          v-if="cutPath"
          :d="cutPath"
          fill="none"
          class="cns-cut"
          stroke-width="2.5"
          stroke-dasharray="6 4"
          :opacity="1 - t * 0.8"
        />

        <template v-if="showLabels">
          <path :d="arcPath" fill="none" class="cns-arc" stroke-width="3" :opacity="Math.min(1, (t - 0.9) / 0.08)" />

          <line :x1="SAX" :y1="SAY" :x2="SAX" :y2="SAY + L" class="cns-dash" stroke-width="1.5" stroke-dasharray="5 4" />
          <text :x="SAX + 10" :y="SAY + L * 0.56" class="cns-text cns-sector-label" font-size="12">
            半径 = 母线 l = {{ fmt(slant) }} cm
          </text>
          <text :x="SAX" :y="SAY + L + 18" text-anchor="middle" class="cns-text cns-accent" font-size="12.5">
            弧长 = 底面周长 2πr = {{ fmt(Cbase) }} cm
          </text>

          <text :x="SAX" :y="CIRCLE_Y + 4" text-anchor="middle" class="cns-text cns-base-label" font-size="11">底面</text>
          <text :x="SAX" :y="CIRCLE_Y + R + 16" text-anchor="middle" class="cns-text cns-accent" font-size="12">
            圆：S底 = πr² = {{ fmt(Sbase) }} cm²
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
      <span>h = {{ fmt(h) }} cm</span>
      <span>母线 l = √(r²+h²) = {{ fmt(slant) }} cm</span>
      <span>底面周长 = {{ fmt(Cbase) }} cm</span>
      <span>S底 = πr² = {{ fmt(Sbase) }} cm²</span>
      <span>S侧 = πrl = {{ fmt(Sside) }} cm²</span>
      <span>S表 = {{ fmt(Stotal) }} cm²</span>
    </div>

    <div class="sliders">
      <label>
        <span>底面半径 r = {{ fmt(r) }} cm</span>
        <input v-model.number="r" type="range" min="1" max="3" step="0.5" aria-label="底面半径" @input="reset" />
      </label>
      <label>
        <span>圆锥的高 h = {{ fmt(h) }} cm</span>
        <input v-model.number="h" type="range" min="3" max="8" step="0.5" aria-label="圆锥的高" @input="reset" />
      </label>
    </div>

    <div class="formula">
      S侧 = πl² × r/l = πrl；S表 = S侧 + S底 = πrl + πr² = {{ fmt(Stotal) }} cm²
    </div>

    <p class="note">
      沿一条母线剪开圆锥的侧面，展开后是一个扇形（不是三角形）。扇形的半径等于圆锥的母线 l（顶点到底面圆周上任意一点的线段，是直角三角形的斜边），扇形的弧长等于底面圆的周长 2πr。因为弧长 2πr 是以 l 为半径的圆周长的 r/l，所以扇形面积 S侧＝πl²×r/l＝πrl；再加上底面圆面积 S底＝πr²，得到 S表＝πrl＋πr²。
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
.cns-text { fill: #cbd5e1; }
.cns-muted { fill: #94a3b8; }
.cns-accent { fill: #fbbf24; }
.cns-cut { stroke: #f87171; }
.cns-arc { stroke: #fbbf24; }
.cns-dash { stroke: #fbbf24; }
.cns-base { fill: rgba(245, 158, 11, 0.35); stroke: #fbbf24; stroke-width: 2; }
.cns-base-label { fill: #fde68a; }
.cns-sector-label { fill: #e2e8f0; }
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
