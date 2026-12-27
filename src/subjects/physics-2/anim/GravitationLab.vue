<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const props = defineProps<{ initialMode?: string }>()

type Mode = 'planets' | 'law' | 'achievements' | 'spaceflight' | 'relativity' | 'binary'
const modes: { key: Mode; label: string }[] = [
  { key: 'planets', label: '开普勒行星运动' },
  { key: 'law', label: '万有引力定律' },
  { key: 'achievements', label: '天体质量与密度' },
  { key: 'spaceflight', label: '卫星运行规律' },
  { key: 'relativity', label: '相对论时空观' },
  { key: 'binary', label: '双星模型' }
]
const mode = ref<Mode>(modes.some((m) => m.key === props.initialMode) ? (props.initialMode as Mode) : 'planets')
watch(
  () => props.initialMode,
  (v) => {
    if (v && modes.some((m) => m.key === v)) mode.value = v as Mode
  }
)
const G = 6.67e-11
const GM_EARTH = 3.986e14
const R_EARTH = 6.4e6
const TAU = Math.PI * 2

/* ---------- 统一播放控制 ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const angle = ref(0)
const elapsed = ref(0)
const nu = ref(0.4)
const playing = ref(false)
let raf = 0
let last = 0

function stopAll() {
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
  const sd = scalePlaybackDelta(dt, playbackSpeed.value)
  elapsed.value += sd
  if (mode.value === 'planets') {
    const rr = kepR.value / KEP_A
    nu.value = (nu.value + sd * 0.55 / (rr * rr)) % TAU
  } else {
    angle.value = (angle.value + sd * visualRate.value) % TAU
  }
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    stopAll()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function resetAnim() {
  stopAll()
  angle.value = 0
  elapsed.value = 0
  nu.value = 0.4
}
watch(mode, resetAnim)
onBeforeUnmount(stopAll)

/* ---------- 开普勒行星运动 ---------- */
const KEP_A = 150
const KEP_E = 0.5
const KEP_SUN = { x: 260, y: 110 }
const kepR = computed(() => (KEP_A * (1 - KEP_E ** 2)) / (1 + KEP_E * Math.cos(nu.value)))
const kepPlanet = computed(() => ({
  x: KEP_SUN.x + kepR.value * Math.cos(nu.value),
  y: KEP_SUN.y - kepR.value * Math.sin(nu.value)
}))
const kepEllipse = computed(() => ({
  cx: KEP_SUN.x - KEP_A * KEP_E,
  cy: KEP_SUN.y,
  rx: KEP_A,
  ry: KEP_A * Math.sqrt(1 - KEP_E ** 2)
}))
const kepRatio = computed(() => kepR.value / (KEP_A * (1 - KEP_E)))
const kepSpeedRatio = computed(() => {
  const r = kepR.value / KEP_A
  const rp = 1 - KEP_E
  const ratio = (2 / r - 1) / (2 / rp - 1)
  return Math.sqrt(Math.max(0, ratio))
})
const kepAreaRatio = computed(() => 1 / (kepRatio.value * kepRatio.value))
const kepSector = (center: number, half: number) => {
  const pts: string[] = []
  const n = 12
  for (let i = 0; i <= n; i++) {
    const v = center - half + (2 * half * i) / n
    const r = (KEP_A * (1 - KEP_E ** 2)) / (1 + KEP_E * Math.cos(v))
    pts.push(`${(KEP_SUN.x + r * Math.cos(v)).toFixed(1)},${(KEP_SUN.y - r * Math.sin(v)).toFixed(1)}`)
  }
  return `M ${KEP_SUN.x} ${KEP_SUN.y} L ${pts.join(' L ')} Z`
}
const kepPeriSector = computed(() => kepSector(0, 0.3))
const kepApoSector = computed(() => kepSector(Math.PI, 0.3 / 9))
const kepPeri = computed(() => ({
  x: KEP_SUN.x + KEP_A * (1 - KEP_E),
  y: KEP_SUN.y
}))
const kepApo = computed(() => ({
  x: KEP_SUN.x - KEP_A * (1 + KEP_E),
  y: KEP_SUN.y
}))

/* ---------- 万有引力定律 ---------- */
const lawM1 = ref(4)
const lawM2 = ref(2)
const lawR = ref(3)
const lawF = computed(() => (G * lawM1.value * lawM2.value) / (lawR.value * lawR.value))
const lawScale = computed(() => Math.min(30, 90 / lawR.value))
const LAW_C = { x: 300, y: 110 }
const lawPos = computed(() => {
  const rPx = lawR.value * lawScale.value
  const r1 = (rPx * lawM2.value) / (lawM1.value + lawM2.value)
  const r2 = (rPx * lawM1.value) / (lawM1.value + lawM2.value)
  const c = Math.cos(angle.value)
  const s = Math.sin(angle.value)
  return {
    m1: { x: LAW_C.x - r1 * c, y: LAW_C.y - r1 * s, r: 8 + lawM1.value * 1.3, rOrbit: r1 },
    m2: { x: LAW_C.x + r2 * c, y: LAW_C.y + r2 * s, r: 8 + lawM2.value * 1.3, rOrbit: r2 }
  }
})
const lawArrow = computed(() => Math.max(14, Math.min(56, 16 + 190 * Math.sqrt(lawF.value / 6.67e-9))))
const lawDir = computed(() => {
  const dx = lawPos.value.m2.x - lawPos.value.m1.x
  const dy = lawPos.value.m2.y - lawPos.value.m1.y
  const len = Math.hypot(dx, dy) || 1
  return { x: dx / len, y: dy / len }
})

/* ---------- 天体质量与密度 ---------- */
const achR = ref(2)
const achT = ref(6)
const achOmega = computed(() => 0.6 + 2.5 / achT.value)
const achOrbitPx = computed(() => 42 + ((achR.value - 1) / 7) * 60)
const achM = computed(() => {
  const r = achR.value * R_EARTH
  const T = achT.value * 3600
  return (4 * Math.PI ** 2 * r ** 3) / (G * T ** 2)
})
const achRho = computed(() => {
  const vol = (4 / 3) * Math.PI * R_EARTH ** 3
  return achM.value / vol
})
const achSat = computed(() => ({
  x: 220 + achOrbitPx.value * Math.cos(angle.value),
  y: 112 - achOrbitPx.value * Math.sin(angle.value)
}))

/* ---------- 卫星运行规律 ---------- */
const spR = ref(2)
const spV = computed(() => Math.sqrt(GM_EARTH / (spR.value * R_EARTH)) / 1000)
const spT = computed(() => {
  const r = spR.value * R_EARTH
  return (2 * Math.PI * Math.sqrt(r ** 3 / GM_EARTH)) / 60
})
const spA = computed(() => GM_EARTH / (spR.value * R_EARTH) ** 2)
const spOrbitPx = computed(() => 30 + ((spR.value - 1) / 6) * 72)
const spSat = computed(() => {
  const R = spOrbitPx.value
  return {
    x: 220 + R * Math.cos(angle.value),
    y: 112 - R * Math.sin(angle.value),
    tx: -Math.sin(angle.value),
    ty: -Math.cos(angle.value)
  }
})

/* ---------- 相对论时空观 ---------- */
const relBeta = ref(0.6)
const relGamma = computed(() => 1 / Math.sqrt(1 - relBeta.value ** 2))
const relL = computed(() => 1 / relGamma.value)
const relDt = computed(() => relGamma.value)
const relShipX = computed(() => 58 + ((elapsed.value * (14 + 95 * relBeta.value)) % 255))
const relClockRest = computed(() => elapsed.value * 1.6)
const relClockShip = computed(() => (elapsed.value * 1.6) / relGamma.value)

/* ---------- 双星模型 ---------- */
const binM1 = ref(3)
const binM2 = ref(1)
const binL = ref(6)
const binR1 = computed(() => (binM2.value / (binM1.value + binM2.value)) * binL.value)
const binR2 = computed(() => (binM1.value / (binM1.value + binM2.value)) * binL.value)
const binT = computed(() => TAU * Math.sqrt(binL.value ** 3 / (binM1.value + binM2.value)))
const binScale = computed(() => Math.min(30, 100 / binL.value))
const binPos = computed(() => {
  const c = Math.cos(angle.value)
  const s = Math.sin(angle.value)
  const r1 = binR1.value * binScale.value
  const r2 = binR2.value * binScale.value
  return {
    m1: { x: 300 - r1 * c, y: 112 - r1 * s },
    m2: { x: 300 + r2 * c, y: 112 + r2 * s },
    r1Px: r1,
    r2Px: r2
  }
})

const visualRate = computed(() => {
  if (mode.value === 'law') return 1.15
  if (mode.value === 'achievements') return achOmega.value
  if (mode.value === 'spaceflight') return Math.max(0.25, 2.2 / Math.pow(spR.value, 1.5))
  if (mode.value === 'relativity') return 1
  if (mode.value === 'binary') return Math.max(0.3, Math.min(2, 20 / binT.value))
  return 1
})
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">万有引力与航天 · 动态演示</span>
      <span class="sub">每个模式都可播放、暂停、重置并切换倍速（0.2× / 0.5× / 1× / 2×）</span>
    </div>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <marker id="p2a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
        <marker id="p2a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
        <marker id="p2a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
        <marker id="p2a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171"/></marker>
        <marker id="p2a-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fb923c"/></marker>
        <marker id="p2a-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker>
      </defs>
    </svg>
    <div class="p2-tabs">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="mode = m.key">
        {{ m.label }}
      </button>
    </div>
    <div class="p2-controls">
      <button type="button" class="p2-btn" :class="{ on: playing }" @click="togglePlay">
        {{ playing ? '暂停' : '播放' }}
      </button>
      <button type="button" class="p2-btn" @click="resetAnim">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="p2-readout"><span>{{ playing ? '播放中' : '已暂停' }}</span></span>
    </div>
    <!-- planets -->
    <template v-if="mode === 'planets'">
      <svg viewBox="0 0 640 220" role="img" aria-label="开普勒行星运动动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <ellipse :cx="kepEllipse.cx" :cy="kepEllipse.cy" :rx="kepEllipse.rx" :ry="kepEllipse.ry" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <path :d="kepPeriSector" class="p2-blue" opacity="0.22"/>
        <path :d="kepApoSector" class="p2-amber" opacity="0.28"/>
        <circle :cx="KEP_SUN.x" :cy="KEP_SUN.y" r="16" class="p2-amber"/>
        <text :x="KEP_SUN.x - 20" :y="KEP_SUN.y + 34" class="p2-amber" font-size="11">太阳（焦点）</text>
        <line :x1="KEP_SUN.x" :y1="KEP_SUN.y" :x2="kepPlanet.x" :y2="kepPlanet.y" class="p2-blue-s" stroke-width="2" stroke-dasharray="4 4"/>
        <circle :cx="kepPlanet.x" :cy="kepPlanet.y" r="8" class="p2-ball"/>
        <circle :cx="kepPeri.x" :cy="kepPeri.y" r="3" class="p2-red"/>
        <circle :cx="kepApo.x" :cy="kepApo.y" r="3" class="p2-green"/>
        <text :x="kepPeri.x - 20" y="132" class="p2-red" font-size="11">近日点 v大</text>
        <text :x="kepApo.x - 12" y="132" class="p2-green" font-size="11">远日点 v小</text>
        <rect x="360" y="44" width="258" height="132" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="374" y="68" class="p2-text" font-size="12">r / r近 = {{ kepRatio.toFixed(2) }}</text>
        <text x="374" y="92" class="p2-text" font-size="12">v / v近 = {{ kepSpeedRatio.toFixed(2) }}</text>
        <text x="374" y="116" class="p2-text" font-size="12">ω / ω近 = {{ kepAreaRatio.toFixed(2) }}</text>
        <text x="374" y="140" class="p2-muted" font-size="11">阴影：相等时间内扫过面积相等</text>
        <text x="374" y="162" class="p2-muted" font-size="11">近日点速率最大，远日点速率最小</text>
      </svg>
      <div class="p2-readout">
        <span>r / r近 = {{ kepRatio.toFixed(2) }}</span>
        <span>v / v近 = {{ kepSpeedRatio.toFixed(2) }}（由能量/活力公式）</span>
        <span>ω / ω近 = (r近/r)² = {{ kepAreaRatio.toFixed(2) }}</span>
      </div>
      <div class="p2-note">开普勒第二定律（面积定律）：行星与太阳的连线在相等时间内扫过相等面积，故近日点速率大、远日点速率小；角速度与 r² 成反比（ω/ω近 = (r近/r)²），线速度满足活力公式 v = √[GM(2/r − 1/a)]。</div>
    </template>

    <!-- law -->
    <template v-else-if="mode === 'law'">
      <svg viewBox="0 0 640 220" role="img" aria-label="万有引力定律动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle :cx="LAW_C.x" :cy="LAW_C.y" :r="lawPos.m1.rOrbit" fill="none" class="p2-axis" stroke-dasharray="4 5"/>
        <circle :cx="LAW_C.x" :cy="LAW_C.y" :r="lawPos.m2.rOrbit" fill="none" class="p2-axis" stroke-dasharray="4 5"/>
        <line :x1="lawPos.m1.x" :y1="lawPos.m1.y" :x2="lawPos.m2.x" :y2="lawPos.m2.y" class="p2-axis" stroke-dasharray="3 4"/>
        <circle :cx="lawPos.m1.x" :cy="lawPos.m1.y" :r="lawPos.m1.r" class="p2-fill-blue"/>
        <circle :cx="lawPos.m2.x" :cy="lawPos.m2.y" :r="lawPos.m2.r" class="p2-fill-blue"/>
        <text :x="lawPos.m1.x - 10" :y="lawPos.m1.y - lawPos.m1.r - 6" class="p2-text" font-size="11">m₁</text>
        <text :x="lawPos.m2.x - 8" :y="lawPos.m2.y - lawPos.m2.r - 6" class="p2-text" font-size="11">m₂</text>
        <line
          :x1="lawPos.m1.x + lawDir.x * lawPos.m1.r"
          :y1="lawPos.m1.y + lawDir.y * lawPos.m1.r"
          :x2="lawPos.m1.x + lawDir.x * (lawPos.m1.r + lawArrow)"
          :y2="lawPos.m1.y + lawDir.y * (lawPos.m1.r + lawArrow)"
          class="p2-arrow p2-red-s"
          marker-end="url(#p2a-red)"
        />
        <line
          :x1="lawPos.m2.x - lawDir.x * lawPos.m2.r"
          :y1="lawPos.m2.y - lawDir.y * lawPos.m2.r"
          :x2="lawPos.m2.x - lawDir.x * (lawPos.m2.r + lawArrow)"
          :y2="lawPos.m2.y - lawDir.y * (lawPos.m2.r + lawArrow)"
          class="p2-arrow p2-red-s"
          marker-end="url(#p2a-red)"
        />
        <text :x="lawPos.m1.x + lawDir.x * (lawPos.m1.r + lawArrow) - 10" :y="lawPos.m1.y + lawDir.y * (lawPos.m1.r + lawArrow) - 8" class="p2-red" font-size="10">F</text>
        <text :x="lawPos.m2.x - lawDir.x * (lawPos.m2.r + lawArrow) - 4" :y="lawPos.m2.y - lawDir.y * (lawPos.m2.r + lawArrow) - 8" class="p2-red" font-size="10">F′</text>
        <circle :cx="LAW_C.x" :cy="LAW_C.y" r="3" class="p2-dot"/>
        <text :x="LAW_C.x + 6" :y="LAW_C.y + 14" class="p2-muted" font-size="10">O</text>
        <rect x="414" y="44" width="204" height="132" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="428" y="68" class="p2-text" font-size="12">F = G m₁m₂ / r²</text>
        <text x="428" y="94" class="p2-green" font-size="12">F = {{ lawF.toExponential(2) }} N</text>
        <text x="428" y="120" class="p2-muted" font-size="11">r = {{ lawR }} m（两球心间距）</text>
        <text x="428" y="142" class="p2-muted" font-size="11">等大、反向，作用在两物体上</text>
        <text x="428" y="164" class="p2-muted" font-size="11">箭头长度仅作示意</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m₁：{{ lawM1 }} kg</span><input v-model.number="lawM1" type="range" min="1" max="10" step="1" /></label>
        <label><span>质量 m₂：{{ lawM2 }} kg</span><input v-model.number="lawM2" type="range" min="1" max="10" step="1" /></label>
        <label><span>距离 r：{{ lawR }} m</span><input v-model.number="lawR" type="range" min="1" max="10" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>F = G m₁m₂ / r² = {{ lawF.toExponential(2) }} N</span>
        <span>m₁、m₂、r 取 1~10 的比较值（G = 6.67×10⁻¹¹ N·m²/kg²）</span>
      </div>
      <div class="p2-note">F 与两质量乘积成正比，与距离平方成反比；r 是两球心间距离，不是半径。两物体间的引力总是大小相等、方向相反，沿两球心连线（示意图中两球绕共同质心转动以体现相互吸引，非真实时间比例）。</div>
    </template>

    <!-- achievements -->
    <template v-else-if="mode === 'achievements'">
      <svg viewBox="0 0 640 220" role="img" aria-label="天体质量与密度动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="220" cy="112" r="34" class="p2-fill-blue"/>
        <text x="196" y="142" class="p2-muted" font-size="11">中心天体 R</text>
        <circle cx="220" cy="112" :r="achOrbitPx" fill="none" class="p2-green-s" stroke-width="2.5" stroke-dasharray="6 4"/>
        <line x1="220" y1="112" :x2="achSat.x" :y2="achSat.y" class="p2-amber-s" stroke-width="2" stroke-dasharray="3 3"/>
        <circle :cx="achSat.x" :cy="achSat.y" r="7" class="p2-ball"/>
        <text x="226" y="98" class="p2-amber" font-size="11">r = {{ achR }}R</text>
        <rect x="356" y="38" width="264" height="146" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="370" y="62" class="p2-text" font-size="12">M = 4π²r³/(GT²)</text>
        <text x="370" y="86" class="p2-green" font-size="12">M = {{ (achM / 1e24).toFixed(2) }}×10²⁴ kg</text>
        <text x="370" y="112" class="p2-text" font-size="12">ρ = M / [(4/3)πR³]</text>
        <text x="370" y="136" class="p2-green" font-size="12">ρ = {{ (achRho / 1000).toFixed(2) }}×10³ kg/m³</text>
        <text x="370" y="160" class="p2-muted" font-size="10.5">r ≈ R 时 ρ = 3π/(GT²)</text>
      </svg>
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: achR === 1 }" @click="achR = 1">近地卫星 r = R</button>
      </div>
      <div class="p2-sliders">
        <label><span>轨道半径 r：{{ achR }} R地</span><input v-model.number="achR" type="range" min="1" max="8" step="0.5" /></label>
        <label><span>周期 T：{{ achT }} h</span><input v-model.number="achT" type="range" min="1" max="24" step="1" /></label>
      </div>
      <div class="p2-readout">
        <span>M = 4π²r³/(GT²) = {{ achM.toExponential(2) }} kg</span>
        <span>ρ = M / [(4/3)πR³] = {{ achRho.toFixed(0) }} kg/m³</span>
        <span>r = {{ (achR * R_EARTH / 1000).toFixed(0) }} km</span>
      </div>
      <div class="p2-note">环绕法求中心天体质量 M = 4π²r³/(GT²)，只需知道环绕天体的轨道半径 r 和周期 T；求密度 ρ = M/[(4/3)πR³] 时还需知道中心天体自身半径 R（图中取 R = R地 = 6.4×10⁶ m）。r、T 可独立调节，用于比较不同观测数据；当 r ≈ R 时 ρ = 3π/(GT²)。</div>
    </template>
    <!-- spaceflight -->
    <template v-else-if="mode === 'spaceflight'">
      <svg viewBox="0 0 640 220" role="img" aria-label="卫星运行规律动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="220" cy="112" r="30" class="p2-fill-blue"/>
        <text x="200" y="116" class="p2-text" font-size="11">地球</text>
        <circle cx="220" cy="112" :r="spOrbitPx" fill="none" class="p2-green-s" stroke-width="2.5" stroke-dasharray="6 4"/>
        <line x1="220" y1="112" :x2="spSat.x" :y2="spSat.y" class="p2-amber-s" stroke-width="2" stroke-dasharray="3 3"/>
        <circle :cx="spSat.x" :cy="spSat.y" r="7" class="p2-ball"/>
        <line
          :x1="spSat.x"
          :y1="spSat.y"
          :x2="spSat.x + spSat.tx * 26"
          :y2="spSat.y + spSat.ty * 26"
          class="p2-arrow p2-green-s"
          marker-end="url(#p2a-green)"
        />
        <text :x="spSat.x + spSat.tx * 32 - 4" :y="spSat.y + spSat.ty * 32 + 4" class="p2-green" font-size="10">v</text>
        <text x="232" y="100" class="p2-amber" font-size="11">r = {{ spR.toFixed(1) }}R</text>
        <rect x="356" y="38" width="264" height="146" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="370" y="62" class="p2-text" font-size="12">v = √(GM/r) = {{ spV.toFixed(2) }} km/s</text>
        <text x="370" y="86" class="p2-text" font-size="12">T = 2π√(r³/GM) = {{ spT.toFixed(1) }} min</text>
        <text x="370" y="110" class="p2-text" font-size="12">a = GM/r² = {{ spA.toFixed(2) }} m/s²</text>
        <text x="370" y="136" class="p2-green" font-size="11.5">r = R 时 v₁ = 7.9 km/s（最大环绕速度）</text>
        <text x="370" y="160" class="p2-muted" font-size="11">高轨低速、大周期、小向心加速度</text>
      </svg>
      <div class="p2-sliders">
        <label><span>轨道半径 r：{{ spR.toFixed(1) }} R地</span><input v-model.number="spR" type="range" min="1" max="7" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span>v = √(GM/r) = {{ spV.toFixed(2) }} km/s</span>
        <span>T = 2π√(r³/GM) = {{ spT.toFixed(1) }} min</span>
        <span>a = GM/r² = {{ spA.toFixed(2) }} m/s²</span>
        <span>{{ spR <= 1.05 ? '近地卫星（第一宇宙速度）' : spR >= 6 ? '高轨：低速、大周期' : '轨道越高，v 越小、T 越大' }}</span>
      </div>
      <div class="p2-note">卫星由万有引力提供向心力：GMm/r² = mv²/r = m(2π/T)²r，得 v = √(GM/r)、T = 2π√(r³/GM)、a = GM/r²。轨道半径越大，线速度越小、周期越大、向心加速度越小（高轨低速大周期）。播放时观察卫星沿轨道运动，速度方向沿切线。</div>
    </template>

    <!-- relativity -->
    <template v-else-if="mode === 'relativity'">
      <svg viewBox="0 0 640 220" role="img" aria-label="相对论长度收缩与时间延缓动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <text x="58" y="34" class="p2-muted" font-size="11">静止参考系中量得 l₀ = 1 m</text>
        <rect x="60" y="42" width="180" height="18" rx="5" class="p2-fill-panel"/>
        <line x1="60" y1="56" x2="60" y2="64" class="p2-axis" stroke-width="1.5"/>
        <line x1="240" y1="56" x2="240" y2="64" class="p2-axis" stroke-width="1.5"/>
        <text x="252" y="56" class="p2-muted" font-size="10">l₀</text>
        <text x="58" y="88" class="p2-green" font-size="11">运动的尺（沿运动方向收缩）：l = l₀/γ = {{ relL.toFixed(3) }} m</text>
        <g :transform="`translate(${relShipX} 104)`">
          <rect x="0" y="0" :width="180 * relL" height="24" rx="6" class="p2-fill-blue"/>
          <polygon :points="`${180 * relL},4 ${180 * relL + 18},12 ${180 * relL},20`" class="p2-fill-blue"/>
          <circle cx="26" cy="12" r="4" class="p2-panel"/>
          <circle :cx="180 * relL - 26" cy="12" r="4" class="p2-panel"/>
        </g>
        <line x1="52" y1="116" x2="320" y2="116" class="p2-axis p2-dash"/>
        <text x="58" y="164" class="p2-amber" font-size="12">v = {{ relBeta.toFixed(2) }} c</text>
        <line x1="58" y1="178" x2="220" y2="178" class="p2-amber-s" stroke-width="3" marker-end="url(#p2a-amber)"/>
        <text x="58" y="204" class="p2-muted" font-size="11">γ = 1/√(1 − v²/c²) = {{ relGamma.toFixed(3) }}</text>
        <circle cx="555" cy="66" r="26" fill="none" class="p2-axis" stroke-width="2"/>
        <line
          x1="555"
          y1="66"
          :x2="555 + 18 * Math.sin(relClockRest)"
          :y2="66 - 18 * Math.cos(relClockRest)"
          class="p2-green-s"
          stroke-width="2.5"
        />
        <circle cx="555" cy="66" r="3" class="p2-dot"/>
        <text x="520" y="106" class="p2-muted" font-size="10.5">静止参考系时钟</text>
        <circle cx="555" cy="146" r="26" fill="none" class="p2-axis" stroke-width="2"/>
        <line
          x1="555"
          y1="146"
          :x2="555 + 18 * Math.sin(relClockShip)"
          :y2="146 - 18 * Math.cos(relClockShip)"
          class="p2-amber-s"
          stroke-width="2.5"
        />
        <circle cx="555" cy="146" r="3" class="p2-dot"/>
        <text x="516" y="186" class="p2-muted" font-size="10.5">飞船时钟（观察者看它走慢）</text>
      </svg>
      <div class="p2-sliders">
        <label><span>飞船速度 v / c：{{ relBeta.toFixed(2) }}</span><input v-model.number="relBeta" type="range" min="0" max="0.99" step="0.01" /></label>
      </div>
      <div class="p2-readout">
        <span>γ = 1/√(1 − v²/c²) = {{ relGamma.toFixed(3) }}</span>
        <span>l = l₀/γ = {{ relL.toFixed(3) }} m</span>
        <span>Δt = γΔt₀ = {{ relDt.toFixed(3) }} s（取 Δt₀ = 1 s）</span>
      </div>
      <div class="p2-note">相对论时空观：v 越接近光速，γ 越大。沿运动方向长度收缩 l = l₀/γ；运动的时钟变慢（Δt = γΔt₀，Δt₀ 为与钟相对静止的参考系测得的固有时间）。低速时 γ ≈ 1，回到牛顿力学。播放时观察飞船长度收缩以及两个时钟指针转速的差别。</div>
    </template>

    <!-- binary -->
    <template v-else>
      <svg viewBox="0 0 640 220" role="img" aria-label="双星模型动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="300" cy="112" :r="binPos.r1Px" fill="none" class="p2-axis" stroke-dasharray="4 5"/>
        <circle cx="300" cy="112" :r="binPos.r2Px" fill="none" class="p2-axis" stroke-dasharray="4 5"/>
        <line :x1="binPos.m1.x" :y1="binPos.m1.y" :x2="binPos.m2.x" :y2="binPos.m2.y" class="p2-axis" stroke-dasharray="4 3"/>
        <circle :cx="binPos.m1.x" :cy="binPos.m1.y" :r="8 + binM1 * 2.4" class="p2-amber"/>
        <circle :cx="binPos.m2.x" :cy="binPos.m2.y" :r="8 + binM2 * 2.4" class="p2-blue"/>
        <text :x="binPos.m1.x - 10" :y="binPos.m1.y - 12 - binM1 * 2.4" class="p2-amber" font-size="11">m₁</text>
        <text :x="binPos.m2.x - 8" :y="binPos.m2.y - 12 - binM2 * 2.4" class="p2-blue" font-size="11">m₂</text>
        <circle cx="300" cy="112" r="4" class="p2-dot"/>
        <text x="306" y="128" class="p2-muted" font-size="10">O</text>
        <line x1="300" y1="112" :x2="binPos.m1.x" :y2="binPos.m1.y" class="p2-amber-s" stroke-width="2"/>
        <line x1="300" y1="112" :x2="binPos.m2.x" :y2="binPos.m2.y" class="p2-blue-s" stroke-width="2"/>
        <rect x="404" y="34" width="216" height="154" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="416" y="58" class="p2-text" font-size="11.5">r₁ = {{ binR1.toFixed(2) }}，r₂ = {{ binR2.toFixed(2) }}</text>
        <text x="416" y="82" class="p2-text" font-size="11.5">r₁ + r₂ = L = {{ binL.toFixed(1) }}</text>
        <text x="416" y="106" class="p2-green" font-size="11.5">T = 2π√(L³/(G(m₁+m₂)))</text>
        <text x="416" y="130" class="p2-text" font-size="11.5">T = {{ binT.toFixed(2) }}（相对单位）</text>
        <text x="416" y="154" class="p2-muted" font-size="10.5">质量大的半径小：r₁:r₂ = m₂:m₁</text>
        <text x="416" y="176" class="p2-muted" font-size="10.5">两星 ω、T 相同；取 G = 1</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m₁：{{ binM1.toFixed(1) }}（相对单位）</span><input v-model.number="binM1" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>质量 m₂：{{ binM2.toFixed(1) }}（相对单位）</span><input v-model.number="binM2" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>两星间距 L：{{ binL.toFixed(1) }}</span><input v-model.number="binL" type="range" min="2" max="10" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>r₁ : r₂ = m₂ : m₁ = {{ (binR1 / binR2).toFixed(2) }}</span>
        <span>v₁ : v₂ = r₁ : r₂ = {{ (binR1 / binR2).toFixed(2) }}</span>
        <span>周期 T = {{ binT.toFixed(2) }}（相对单位）</span>
      </div>
      <div class="p2-note">双星由彼此间的万有引力提供向心力，绕共同连线上同一点 O 做周期、角速度相同的匀速圆周运动：r₁ + r₂ = L，m₁r₁ = m₂r₂，Gm₁m₂/L² = m₁ω²r₁ = m₂ω²r₂，解得 T = 2π√(L³/[G(m₁+m₂)])（本演示取 G = 1 相对单位）。质量大的星轨道半径小、线速度小。</div>
    </template>
  </div>
</template>
